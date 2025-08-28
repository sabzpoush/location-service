#!/bin/sh

# Create a directory for the files
mkdir -p seeder
cd seeder || {
    echo "Error: Failed to change to seeder directory"
    exit 1
}

# Download all SQL files from the psql directory
files="world.sql"

for file in $files; do
    echo "Downloading $file..."
    curl -s -O "https://raw.githubusercontent.com/dr5hn/countries-states-cities-database/master/psql/$file" || {
        echo "Error: Failed to download $file"
        exit 1
    }
done

echo "Download completed!"