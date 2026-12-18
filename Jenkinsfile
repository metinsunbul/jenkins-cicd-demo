// Jenkins Pipeline başlangıcı.
pipeline {
agent any
environment {
IMAGE_NAME = 'jenkins-cicd-demo'
}
stages {
stage('Checkout') {
steps {
checkout scm
sh 'ls -la'
}
}
stage('Build') {
steps {
sh "docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} ."
}
}
stage('Test') {
steps {
sh "docker build -f Dockerfile.test -t ${IMAGE_NAME}-test:${BUILD_NUMBER} ."
sh "docker run -rm ${IMAGE_NAME}-test:${BUILD_NUMBER}"
}
}
stage('Deploy') {
steps {
sh 'docker rm -f demo-app | true'
sh "docker run -d -name demo-app -p 3001:3000 ${IMAGE_NAME}:${BUILD_NUMBER}"
sh 'sleep 5'
sh 'docker exec demo-app wget -qO- http: /localhost:3000/health | grep UP'
}
}
}
}
