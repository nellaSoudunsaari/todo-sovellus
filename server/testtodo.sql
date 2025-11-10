DROP TABLE IF EXISTS task;
DROP TABLE IF EXISTS account;

CREATE TABLE task(
    id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL
);

CREATE TABLE account(
    id serial PRIMARY KEY,
    email VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL    
);

INSERT INTO task (description) VALUES ('Test task');
INSERT INTO task (description) VALUES ('Another test task');