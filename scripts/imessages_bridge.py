#!/usr/bin/env python3
"""
iMessages bridge — reads ~/Library/Messages/chat.db and outputs JSON.
Requires Full Disk Access for the process running it (System Settings > Privacy).
"""
import sqlite3
import json
import os
import sys
import argparse

APPLE_EPOCH_OFFSET = 978307200  # seconds between Unix epoch and Apple's 2001-01-01

def get_messages(limit: int = 10):
    db_path = os.path.expanduser("~/Library/Messages/chat.db")
    if not os.path.exists(db_path):
        return {"messages": [], "error": "chat.db not found"}

    try:
        conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)
        cursor = conn.cursor()
        cursor.execute(
            """
            SELECT
                m.text,
                (m.date / 1000000000) + ? AS unix_ts,
                COALESCE(h.id, 'Unknown') AS contact,
                m.is_from_me
            FROM message m
            LEFT JOIN handle h ON m.handle_id = h.rowid
            WHERE m.text IS NOT NULL AND m.text != ''
            ORDER BY m.date DESC
            LIMIT ?
            """,
            (APPLE_EPOCH_OFFSET, limit),
        )
        rows = cursor.fetchall()
        conn.close()
        messages = [
            {
                "text": row[0],
                "date": row[1],
                "contact": row[2],
                "is_from_me": bool(row[3]),
            }
            for row in rows
        ]
        return {"messages": messages}
    except Exception as e:
        return {"messages": [], "error": str(e)}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=10)
    args = parser.parse_args()
    print(json.dumps(get_messages(args.limit)))
