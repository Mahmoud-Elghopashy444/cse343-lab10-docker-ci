#!/usr/bin/env bash
URL=${URL:-http://localhost:5000}/api/courses

run() {
  echo "\$ $*"
  "$@"
  echo
  echo
}

run curl -s -X POST "$URL" -H "Content-Type: application/json" -d '{"title":"React from Scratch","description":"Components, state and hooks.","instructor":"Mahmoud Abdelsadek","price":450,"category":"Web Development"}'
ID=$(curl -s "$URL?instructor=Mahmoud%20Abdelsadek" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).courses[0]._id))')
run curl -s "$URL"
run curl -s "$URL?category=Web%20Development&sort=price"
run curl -s "$URL/$ID"
run curl -s -X PUT "$URL/$ID" -H "Content-Type: application/json" -d '{"price":399}'
run curl -s -X PATCH "$URL/$ID/enroll"
run curl -s -X DELETE "$URL/$ID"
run curl -s "$URL/$ID"
run curl -s -X POST "$URL" -H "Content-Type: application/json" -d '{"title":"Bad course","price":-5,"category":"Cooking"}'
