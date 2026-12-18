To verify that your entire pipeline works locally before pushing to Git, you can run the exact same Docker commands from your Jenkinsfile directly in your terminal (inside your jenkins-lab project folder).

1. Test the Production Build (Dockerfile)

Build your main application image using a local tag instead of Jenkins's ${BUILD_NUMBER}:
bash
docker build -t jenkins-cicd-demo:local .
Kodu dikkatli kullanın.

2. Run the Automated Tests (Dockerfile.test)

Build the test image and immediately run the container (with --rm so it deletes itself when done):
bash
docker build -f Dockerfile.test -t jenkins-cicd-demo-test:local .
docker run --rm jenkins-cicd-demo-test:local
Kodu dikkatli kullanın.
If your tests pass, you will see the node --test output and the container will exit cleanly.

3. Test Running & Health-Checking the App

Start the container locally on port 3001 (matching your Jenkinsfile) and verify the /health endpoint:
bash
docker rm -f demo-app 2>/dev/null || true
docker run -d --name demo-app -p 3001:3000 jenkins-cicd-demo:local
curl http://localhost:3001/health
Kodu dikkatli kullanın.
Expected output: {"status":"UP"}

4. Clean Up Local Test Resources

Once verified, stop the container and remove the temporary local images so they don't take up disk space:
bash
docker rm -f demo-app
docker rmi jenkins-cicd-demo:local jenkins-cicd-demo-test:local
Kodu dikkatli kullanın.

Quick Shortcut (Without Docker)

If you just want a fast sanity check on your Node.js code before building Docker images, you can also run:
bash
npm ci
npm test
Kodu dikkatli kullanın.
Would you like to automate these local checks with a Git pre-push hook or review your compose.yaml file next?