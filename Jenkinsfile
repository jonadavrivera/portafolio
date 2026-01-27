pipeline {
  agent any

  options {
    // Evita el "Declarative: Checkout SCM" automático, para no duplicar checkout
    skipDefaultCheckout(true)

    // Logs más legibles
    timestamps()

    // Evita que se encimen builds del mismo job (opcional)
    disableConcurrentBuilds()

    // Mantén historial razonable (opcional)
    buildDiscarder(logRotator(numToKeepStr: '20'))
  }

  environment {
    // Para que vitest/tsc/vite se comporten como CI
    CI = 'true'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Tooling') {
      steps {
        sh '''
          node -v || true
          npm -v || true
        '''
      }
    }

    stage('Install') {
      steps {
        // Recomendado en CI si existe package-lock.json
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
      steps {
        sh 'npm run lint'
      }
    }

    stage('Test (Vitest)') {
      steps {
        // Usa modo "run" para CI (no watch)
        sh 'npm run test:run'
      }
    }

    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Archive dist') {
      steps {
        // Guarda el build como artefacto descargable dentro de Jenkins
        archiveArtifacts artifacts: 'dist/**', fingerprint: true, onlyIfSuccessful: true
      }
    }
  }

  post {
    always {
      // Limpia workspace para que el contenedor no crezca infinito
      cleanWs(deleteDirs: true, disableDeferredWipeout: true)
    }
  }
}
