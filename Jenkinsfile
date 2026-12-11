#!groovy
@Library('utils@master') _
import no.fiskeridir.Docker

def getCommitBodyRaw(commitHash="HEAD") {
    return sh(
        script: "git log -n 1 --pretty=format:%B $commitHash",
        returnStdout: true
    )
}

// Simple value parsing for tags from message
// [TAG-NAME] has the value true
// [TAG-NAME=TEST] has the value "TEST"
def getCommitMessageTag(commitMessage, tag) {
    def messageSingleLine = commitMessage.replace("\n", " ")
    def tagPattern = /.*\[(?<key>$tag)=?(?<value>.*?)?\].*/
    def match = messageSingleLine =~ tagPattern

    if (match.matches()) {
        def value = match.group("value")

        if (value) {
            return value
        }

        return true
    }

    return false
}

dockyard(terse: true) {
  environment = 'test'

  def commitMessage = getCommitBodyRaw()
  def skipBuild = getCommitMessageTag(commitMessage, "skip ci")

  if (!skipBuild) {
    withCredentials([string(credentialsId: 'GLOBAL_NPM_TOKEN_PUBLISH', variable: 'NPM_TOKEN'), string(credentialsId: 'BITBUCKET_CREDENTIALS', variable: 'BITBUCKET_CREDENTIALS')]) {
      dockerNodeImage = 'harbor.fiskeridirektoratet.no/minside/minside-docker:playwright-1.65'
      dockerNodeOpts = [
        '-u 1000:1000',
        '-e PLAYWRIGHT_BROWSERS_PATH=/ms-playwright',
        '-e CI=true',
        '-e NPM_TOKEN',
        '-v /home/jenkins:/home/jenkins',
        '-m 8g',
        '--cpus=6',
        '--init',
        '--ipc=host',
      ].join(' ')

      stage('install') {
        docker.image(dockerNodeImage).inside(dockerNodeOpts) {
          sh "pnpm install --frozen-lockfile --ignore-scripts"
        }
      }

      chat.notifyStarted()

      parallel(
        'code check': {
          stage('check code format') {
            docker.image(dockerNodeImage).inside(dockerNodeOpts) {
              sh "pnpm run code:check"
            }
          }
        },
        'build': {
          stage('build') {
            docker.image(dockerNodeImage).inside(dockerNodeOpts) {
              sh "pnpm run build"
            }
          }
        },
      )

      if (env.BRANCH_NAME.startsWith('PR')) {
        parallel(
          'unit test': {
            stage('unit test') {
              docker.image(dockerNodeImage).inside(dockerNodeOpts) {
                sh "pnpm run test:unit"
              }
            }
          },
          'storybook test shard 1': {
            stage('storybook tests 1/2') {
              docker.image(dockerNodeImage).inside(dockerNodeOpts) {
                sh "pnpm run storybook:test:shard --shard=1/2"
              }
            }
          },
          'storybook test shard 2': {
            stage('storybook tests 2/2') {
              docker.image(dockerNodeImage).inside(dockerNodeOpts) {
                sh "pnpm run storybook:test:shard --shard=2/2"
              }
            }
          },
        )
      }

      env.GIT_BRANCH = env.BRANCH_NAME

      if (env.BRANCH_NAME == 'master' || env.BRANCH_NAME.startsWith('alpha/')) {
        stage('release to npmjs') {
          docker.image(dockerNodeImage).inside(dockerNodeOpts) {
            sh """
                pnpm config set //registry.npmjs.org/:_authToken "$NPM_TOKEN"
                export GIT_CREDENTIALS="svcBitbucket:${BITBUCKET_CREDENTIALS}"
                command cp -f -- .github/README.github.md README.md
                pnpm exec semantic-release
              """
            chat.notifyDeploy('NPM')
            sh '''
              echo "Package available with 'pnpm add $(grep -oP '(?<=\"name\": \")(.*)(?=\")' package.json)@$(git describe --tags --abbrev=0 | cut -c 2-)'"
              '''
          }
        }
      }

      if (env.BRANCH_NAME in ['master']) {
        stage('build storybook') {
          docker.image(dockerNodeImage).inside(dockerNodeOpts) {
            sh "pnpm run build-storybook"
          }
        }

        stage('docker build') {
          image = docker.build config.dockerImage, '--pull .'
        }

        stage('docker push') {
          image.push()
        }

        stage('Deploy to test') {
          helmDeploy2(config, environment, [chat: chat, migrate: false])
          chat.notifyDeploy("${config.namespace}-${environment}")
        }

      } else if (env.CHANGE_BRANCH?.contains('deploy')) {
        stage('build storybook') {
          docker.image(dockerNodeImage).inside(dockerNodeOpts) {
            sh "pnpm run build-storybook"
          }
        }

        stage('docker build') {
          image = docker.build config.dockerImage, '--pull .'
        }

        stage('docker push') {
          image.push()
        }

        stage('pr deployment') {
          def tag = Docker.buildTag(env.BRANCH_NAME, env.BUILD_NUMBER)
          def branch = env.CHANGE_BRANCH
          def filePath = './env/test/minside-designsystem/deployments.txt'
          argoPrDeploy('min_side', 'argo-cd-minside', tag, branch, filePath)
        }

      } else if (!env.BRANCH_NAME.startsWith('alpha/')) {
        stage('build storybook') {
          docker.image(dockerNodeImage).inside(dockerNodeOpts) {
            sh "pnpm run build-storybook"
          }
        }

        stage('docker build') {
          image = docker.build config.dockerImage, '--pull .'
        }
      }

      chat.notifySuccessful()
    }
  }
}
