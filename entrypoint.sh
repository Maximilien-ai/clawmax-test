#!/bin/sh
set -eu

/usr/local/bin/sandbox-api &

wait_for_port() {
    port="$1"
    timeout=30
    count=0
    while ! nc -z 127.0.0.1 "$port"; do
        sleep 1
        count=$((count + 1))
        if [ "$count" -gt "$timeout" ]; then
            echo "Timeout waiting for port $port"
            exit 1
        fi
    done
}

wait_for_port 8080

curl http://127.0.0.1:8080/process \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"workingDir":"/app","command":"./run-demo.sh","name":"todo-demo","keepAlive":true,"waitForCompletion":false}'

wait
