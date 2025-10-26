const fs = require('fs');
const path = require('path');
const {exec} = require('child_process')

function deployModel() {
    exec('ollama create aisyah1.3 -f Modelfile', (error, stdout, stderr) => {
        if (error) {
            console.error(`Error deploying model: ${error.message}`);
            return;
        }
        console.log(`Model deployed successfully: ${stdout}`);
});
}

deployModel();