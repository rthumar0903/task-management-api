-> For setup project follow below step :

-> For DB setup

- first run command "docker compose up"
  it will pull postgress container and run with specific credentials.
- create .env file for loca as given as .env.example

-> For project

- run command "npm i"
- run "npm run start"

-> APIs

- http://localhost:3000/api#/ (swagger url)
- API list you can see in image (publice folder->image.png)

-> For Open API

- paste you Open AI API key to .env for task priority suggestion

Architecture Explanation :

For better structure and extendable code i've chose nestjs as backend.
we have related data with same structured so, chose Postgress database(SQL). For compatibility added postgress as docker container.

Added jwt auth.

-> Tenant :
for manage organizations i've added APIs for tenant register and get details

-> User :
for particular tenant we can register user so implemented API for user register and get details.
also, implemented login API for authentication/authorization.

-> Task :
for task management implemented APIs : - create task - update task - assign task - get task details
-> added proper pagination to reduce latency.

-> Handled async await properly to maintain asynchronization.

-> For AI integration implemented separate service because in future if we want to replace with different provider then we can easily replace that service only.
