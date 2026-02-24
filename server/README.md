# Backend for Hacker Day 2

This simple Express server connects to a MySQL database called `carlosdb` and exposes CRUD
APIs for an `employees` table. The frontend (React) expects the server to run on port 5000.

## Setup

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Configure environment variables (optional) or edit `server.js`:

   - For **Unix/macOS** terminal you can export directly:
     ```bash
     export DB_HOST=localhost
     export DB_USER=root
     export DB_PASS=yourpassword
     export DB_NAME=carlosdb
     export PORT=3306
     ```

   - On **Windows (PowerShell)** use `setx` or a `.env` file instead:
     ```powershell
     setx DB_HOST "localhost"
     setx DB_PORT "3306"          # MySQL port (optional)
     setx DB_USER "root"
     setx DB_PASS "yourpassword"
     setx DB_NAME "carlosdb"
     setx PORT "5000"             # HTTP server port (do NOT set to 3306!)
     ```

   - Alternatively create a `.env` file in the `server` directory with the keys above. Include `DB_PORT` only if your database listens on a non‑standard port. **Do not set `PORT` to 3306 or to the same value as `DB_PORT`**; the code will warn, but the HTTP server will still try to listen on that port.

   - To verify the application can reach the database, run a manual network test from the same machine before starting the server:
     ```bash
     # macOS/Linux
     nc -vz 209.166.123.107 3306
     # or
     telnet 209.166.123.107 3306

     # Windows (PowerShell)
     Test-NetConnection -ComputerName 209.166.123.107 -Port 3306
     # or using nc if installed:
     nc -vz 209.166.123.107 3306
     ```
     A successful connection confirms the host and port are reachable; a timeout/refusal (ETIMEDOUT) means the address is not accessible from your network. Common causes:
     * remote server is down or not listening on that IP/port
     * firewall/network rules block outgoing 3306
     * the database service only accepts local connections
     
     The Node application cannot resolve network-level issues; fix the host or run a local database instead (see below).

### Local development alternative

If you don’t have a publicly‑accessible MySQL instance or cannot fix network restrictions, run a local database for development. A quick option is Docker:

```bash
# start a disposable MySQL container (password and volume shown for example)
docker run --name hackday-db -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=carlosdb -p 3306:3306 -d mysql:8

# after container starts, you can connect with
mysql -h 127.0.0.1 -P 3306 -u root -psecret carlosdb
```

Then set your `.env` to
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=secret
DB_NAME=carlosdb
```

or adjust credentials if you created a non‑root user. Restart the server and it should connect immediately.

Using a local container avoids network/firewall issues and is ideal for development and testing.


3. Create the database/table if not already present (run in MySQL client):
   ```sql
   CREATE DATABASE IF NOT EXISTS carlosdb;
   USE carlosdb;

   CREATE TABLE IF NOT EXISTS employees (
     id INT AUTO_INCREMENT PRIMARY KEY,
     first_name VARCHAR(100) NOT NULL,
     last_name VARCHAR(100) NOT NULL,
     address VARCHAR(255),
     city VARCHAR(100),
     state VARCHAR(50),
     zip VARCHAR(20),
     email VARCHAR(150),
     salary DECIMAL(10,2)
   );
   ```

4. Start the server:
   ```bash
   npm start
   ```
> 💡 **Troubleshooting**
> - If you see `ECONNREFUSED` or `Unable to connect to MySQL` in the logs, it means the database server
>   isn’t reachable. Make sure your MySQL service is running (e.g. via XAMPP/WAMP, `mysqld` service, etc.)
>   and listening on the port you expect (default **3306**).
> - You can override connection parameters with environment variables before starting:
>   ```bash
>   export DB_HOST=127.0.0.1
>   export DB_PORT=3306
>   export DB_USER=root
>   export DB_PASS=yourpassword
>   export DB_NAME=carlosdb
>   ```
The React app can now hit `http://localhost:3306/employees` for list/create/update/delete operations.
