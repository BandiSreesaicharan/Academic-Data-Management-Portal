const assert = require("node:assert/strict");
const mysql = require("mysql2/promise");

const BASE_URL = "http://127.0.0.1:5000";

async function testDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    try {
        const [rows] = await connection.execute(
            "SELECT email FROM users WHERE email = ?",
            ["student@example.test"]
        );

        assert.equal(rows.length, 1);
        console.log("PASS: Database connectivity");
    } finally {
        await connection.end();
    }
}

async function testHomepage() {
    for (let i = 0; i < 30; i++) {
        try {
            const response = await fetch(BASE_URL, {
                signal: AbortSignal.timeout(3000)
            });

            if (response.ok) {
                console.log("PASS: Application homepage");
                return;
            }
        } catch (error) {
            // Wait for application startup.
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    throw new Error("Application homepage unavailable");
}

async function login(email, password) {
    const response = await fetch(
        `${BASE_URL}/api/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password }),
            signal: AbortSignal.timeout(5000)
        }
    );

    assert.ok(response.status < 500);

    return response.json();
}

async function main() {
    await testDatabase();
    await testHomepage();

    const valid = await login(
        "student@example.test",
        "test-password"
    );

    assert.equal(valid.success, true);
    console.log("PASS: Valid login");

    const invalid = await login(
        "student@example.test",
        "wrong-password"
    );

    assert.equal(invalid.success, false);
    console.log("PASS: Invalid password rejected");

    const unknown = await login(
        "unknown@example.test",
        "test-password"
    );

    assert.equal(unknown.success, false);
    console.log("PASS: Unknown user rejected");

    console.log("ALL INTEGRATION TESTS PASSED");
}

main().catch(error => {
    console.error("TEST FAILED:", error.message);
    process.exit(1);
});
