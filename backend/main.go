package main

import (
	"database/sql"
	"fmt"
	"os"
)

func main() {
	mySqlUser := os.Getenv("MYSQL_USER")
	mySqlPassword := os.Getenv("MYSQL_PASSWORD")
	mySqlHost := os.Getenv("MYSQL_HOST")
	mySqlDatabase := os.Getenv("MYSQL_DATABASE")

	connStr := fmt.Sprintf(fmt.Sprintf("%s:%s@%s/%s", mySqlUser, mySqlPassword, mySqlHost, mySqlDatabase))
	db, err := sql.Open("mysql", connStr)
}
