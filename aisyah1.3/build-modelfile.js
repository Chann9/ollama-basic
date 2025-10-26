const fs = require('fs');
const path = require('path');

function generateModelfilecontent(knowladge){
    return `
FROM gemma3:1b

#menambahkan system prompt agar model selalu sopan
SYSTEM """
you are a QnA assistent for Kaizen Convention judge.
Always answer based on the following knowlade base.
If the answer is not in the knowladge base, say 'I cannot find the answer
in the provided information'

knowladge base:
${knowladge}
"""

# set patameter default
PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER num_ctx 4096
    `
}

function buildModelFile() {
    try {
        console.log('Building model file ...');
        const pathToKnowladge = path.join(__dirname, './knowladge.txt');

        const knowledgeContent = fs.readFileSync(pathToKnowladge, 'utf-8');

        if(!knowledgeContent) {
            throw Error('Knowledge.txt is empty or not found');
        }

        console.log('starting building modelfile ...');

        const modelfileContent = generateModelfilecontent(knowledgeContent);

        const pathToModelfile = path.join(__dirname, './Modelfile');

        fs.writeFileSync(pathToModelfile, modelfileContent, { encoding: 'utf-8' })

    } catch (error) {
        console.error('Error building modelfile:', error.message);
        process.exit(1);
    }
};

buildModelFile();