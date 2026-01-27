pipeline {
  agent any
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Hola') {
      steps { sh 'echo "Jenkins OK: Jenkinsfile encontrado"' }
    }
  }
}
