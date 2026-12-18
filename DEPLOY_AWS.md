# Deploying on an AWS EC2 instance

1. Create a free AWS account and launch an **EC2** instance (Amazon Linux or Ubuntu, `t2.micro` / `t3.micro` free tier).
2. In the instance's security group, allow inbound **TCP 5000** (and 22 for SSH).
3. Connect with **EC2 Instance Connect**.
4. Install git and Docker, then start the app:

```bash
sudo yum update -y
sudo yum install -y git docker
sudo service docker start
sudo usermod -aG docker ec2-user
sudo mkdir -p /usr/local/lib/docker/cli-plugins
sudo curl -SL https://github.com/docker/compose/releases/latest/download/docker-compose-linux-x86_64 -o /usr/local/lib/docker/cli-plugins/docker-compose
sudo chmod +x /usr/local/lib/docker/cli-plugins/docker-compose

git clone https://github.com/Mahmoud-Elghopashy444/cse343-lab10-docker-ci.git
cd cse343-lab10-docker-ci
sudo docker compose up -d --build
```

5. Open `http://<EC2-public-IP>:5000/api/courses` in a browser.

Without Docker, install Node.js (`sudo yum install -y nodejs`), run `npm install` and `npm start`, and set `MONGO_URI` to a MongoDB Atlas connection string.
