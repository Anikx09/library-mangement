# Athena - Library Management System (J2EE Version)

This is the **J2EE Dynamic Web Project** version of the Athena Library Management System. It is structured specifically for **Eclipse IDE**, running on **Apache Tomcat (v9.0/10.0)**, and connecting to an **Oracle Database** via JDBC.

---

## 📂 Project Structure

```
library-management-system-j2ee/
├── .project         # Eclipse Project definition metadata
├── .classpath       # Eclipse compilation paths (Java 17 JRE)
├── .settings/       # Project facets configuration (Web Module 4.0, Tomcat 9.0)
├── db_setup.sql     # Oracle DB table definitions and mock seeds
├── src/             # Java Resource packages
│   └── com/library/
│       ├── db/         # DBConnection.java (JDBC Connector)
│       ├── models/     # Book.java, Member.java, Transaction.java
│       └── servlets/   # API Servlets (BookServlet, MemberServlet, TransactionServlet)
└── WebContent/      # Frontend Client UI assets
    ├── index.html   # Main dashboard canvas
    ├── style.css    # Royal Emerald & Gold stylesheet
    ├── app.js       # Asynchronous fetch client interacting with J2EE Servlets
    └── WEB-INF/     # Deployment configuration
        ├── web.xml  # Welcome-file router mapping
        └── lib/     # Placeholder directory for ojdbc.jar driver
```

---

## 🚀 Eclipse Import & Setup Guide

### Step 1: Open Eclipse and Import Project
1. Open **Eclipse IDE for Enterprise Java and Web Developers** (Enterprise Edition).
2. Go to **File ➔ Import...**
3. Select **General ➔ Existing Projects into Workspace** and click **Next**.
4. Set the **Select root directory** option, click **Browse...**, and navigate to this folder:
   `c:\Users\yashr\.antigravity\library-management-system-j2ee`
5. Ensure the checkbox for `library-management-system-j2ee` is selected.
6. Click **Finish**. Eclipse will recognize all source folders and WebContent structure immediately!

### Step 2: Database Setup (Oracle)
1. Open your SQL client (e.g. Oracle SQL Developer, DBeaver) and log in to your Oracle database instance.
2. Open and execute the [db_setup.sql](file:///c:/Users/yashr/.antigravity/library-management-system-j2ee/db_setup.sql) script to create and seed the `LMS_BOOKS`, `LMS_MEMBERS`, and `LMS_TRANSACTIONS` tables.
3. Open `src/com/library/db/DBConnection.java` in Eclipse.
4. Verify the database parameters (URL, Port, User, and **Password**):
   ```java
   private static final String URL = "jdbc:oracle:thin:@localhost:1521:xe";
   private static final String USER = "system";
   private static final String PASSWORD = "YOUR_DATABASE_PASSWORD"; // Update this
   ```

### Step 3: Add Oracle JDBC Driver
1. Place your Oracle JDBC Driver file (e.g. `ojdbc8.jar`, `ojdbc10.jar`, or `ojdbc11.jar`) inside the project's **`WebContent/WEB-INF/lib/`** directory.
2. In Eclipse, right-click the project folder ➔ select **Refresh** (or press F5).
3. Right-click project ➔ **Build Path ➔ Configure Build Path...**
4. Under **Libraries** ➔ select **Classpath** ➔ click **Add JARs...**
5. Navigate into `library-management-system-j2ee/WebContent/WEB-INF/lib/` and select your `ojdbcX.jar`.
6. Click **Apply and Close**.

### Step 4: Run on Tomcat Server
1. Right-click the project folder in Eclipse.
2. Select **Run As ➔ Run on Server**.
3. Choose your configured **Apache Tomcat** runtime server and click **Finish**.
4. The application will compile and open automatically in Eclipse's internal web browser or default browser at:
   `http://localhost:8080/library-management-system-j2ee/`
