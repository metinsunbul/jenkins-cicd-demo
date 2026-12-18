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
                sh "docker run --rm ${IMAGE_NAME}-test:${BUILD_NUMBER}"
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f demo-app || true'
                sh "docker run -d --name demo-app -p 3001:3000 ${IMAGE_NAME}:${BUILD_NUMBER}"
                sh 'sleep 5'
                sh 'docker exec demo-app wget -qO- http://localhost:3000/health | grep UP'
            }
        }
    }
    post {
        always {
            // Test imajlarının sunucuda yer kaplamasını önlemek için temizlik
            sh "docker rmi -f ${IMAGE_NAME}-test:${BUILD_NUMBER} || true"
        }
    }
}

// 2. Dikkat Edilmesi Gereken Nokta: node:26-alpine İçinde wget Kullanımı

// Deploy aşamasında çalıştırdığınız şu komut:
// groovy
// sh 'docker exec demo-app wget -qO- http://localhost:3000/health | grep UP'
// Kodu dikkatli kullanın.
// node:26-alpine imajında wget (BusyBox üzerinden) varsayılan olarak gelir; ancak grep UP ile wget çıktısını kontrol ederken bağlantı hatası olursa hata mesajını gizlediği (-q) için sorunun nedenini görmeniz zorlaşabilir. Bunun yerine wget --spider -q veya curl alternatiflerini bilmek faydalıdır, ancak mevcut hali Alpine imajında çalışacaktır.




// what does the below means wget -qO- http://localhost:3000/health | grep UP

// This command checks if a local web service is healthy and running by fetching its status endpoint and looking for the word "UP".

// Breakdown of the Command

// • wget: A command-line tool used to download files or fetch content from the web.
// • -q (Quiet): Hides wget's usual progress bars, connection logs, and error messages so the output stays clean.
// • -O- (Output to standard output): Normally, wget saves downloaded content to a file. The uppercase -O followed by a dash (-) tells it to print the response directly to your terminal screen instead.
// • http://localhost:3000/health: The target URL. It points to a /health check route on an application running locally on port 3000 (common for Node.js, React, or Rails apps).
// • | (Pipe): Takes the text output printed by wget and passes it directly as input into the next command.
// • grep UP: Searches the incoming text for the exact string UP. If it finds it, it prints the matching line(s) and exits with a success status (0). If not, it prints nothing and exits with a failure status (1).
