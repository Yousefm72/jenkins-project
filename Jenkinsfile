pipeline {
    agent any

    options {
        skipDefaultCheckout()
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Run Tests') {
            steps {
                sh 'docker run --rm -v "$WORKSPACE:/app:ro" -w /app node:22-alpine node test.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t jenkins-app:latest .'
            }
        }

        stage('Run Container') {
            steps {
                sh '''
                    docker rm -f jenkins-app || true
                    docker run -d \
                    --name jenkins-app \
                    -p 3000:3000 \
                    jenkins-app:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed!'
        }
    }
}
