pipeline {
    agent any

    environment {
        DEPLOY_HOST = '100.95.83.74'
        DEPLOY_USER = 'ubuntu'
        APP_DIR     = '~/portfolio'
    }

    stages {
        stage('Deploy to A1.Flex') {
            steps {
                sshagent(credentials: ['a1-flex-ssh']) {
                    sh """
                        ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} '
                            cd ${APP_DIR} &&
                            git pull origin main &&
                            docker compose up -d --build
                        '
                    """
                }
            }
        }
    }
    post {
        success {
            echo 'Deployment to https://lexusnc.me succeeded!'
        }
        failure {
            echo 'Deployment failed. Check the console output above.'
        }
    }
}
