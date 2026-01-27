pipeline {
  agent {
    docker {
      image 'node:20-bookworm'
      args '-u root:root'
      reuseNode true
    }
  }

  options {
    skipDefaultCheckout(true)
    timestamps()
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '20'))
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Tooling') {
      steps {
        sh 'node -v && npm -v'
      }
    }

    stage('Install') {
      steps {
        sh '''
          if [ -f package-lock.json ]; then
            npm ci
          else
            npm install
          fi
        '''
      }
    }

    stage('Lint') {
      steps { sh 'npm run lint' }
    }

    stage('Test (Vitest)') {
      steps { sh 'npm run test:run' }
    }

    stage('Build') {
      steps { sh 'npm run build' }
    }

    stage('Archive dist') {
      steps {
        archiveArtifacts artifacts: 'dist/**', fingerprint: true, onlyIfSuccessful: true
      }
    }
  }

  post {
    always {
      cleanWs(deleteDirs: true, disableDeferredWipeout: true)
    }
  }
}
