const fs = require('fs');
const path = require('path');

function generateModelfileContent(knowledgejarkom, knowledgeenglish, knowledgemath, knowledgeindonesia) {
    return `# Model File
# Gunakan Gemma3 sebagai base model 
FROM gemma3:1b

# Tambahkan system prompt agar model selalu sopan
SYSTEM """
You are a Q&A assistant for Kaizen Convention Judge.
Always answer based on the following knowledge base.
If the answer is not in the knowledge base, say 'I cannot find the answer
in the provided information.'

Knowledge Base:
${knowledgejarkom}
${knowledgeenglish}
${knowledgemath}
${knowledgeindonesia}
"""

# Set parameter default
PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER num_ctx 4096
`
}

function buildModelfile(){
    try {
        console.log('Building modelfile...');
        const pathToKnowledgejarkom = path.join(__dirname, './knowledgejarkom.txt');
        const pathToKnowledgeEnglish = path.join(__dirname, './knowledgeenglish.txt');
        const pathToKnowledgeMath = path.join(__dirname, './knowledgemath.txt');
        const pathToKnowledgeindonesia = path.join(__dirname, './knowledgeindonesia.txt');

        const knowledgeContentjarkom = fs.readFileSync(pathToKnowledgejarkom, 'utf-8');
        const knowledgeContentEnglish = fs.readFileSync(pathToKnowledgeEnglish, 'utf-8');
        const knowledgeContentMath = fs.readFileSync(pathToKnowledgeMath, 'utf-8');
        const knowledgeContentindonesia = fs.readFileSync(pathToKnowledgeindonesia, 'utf-8');

        if (!knowledgeContentjarkom) {
            throw Error('knowledgejarkom.txt is empty or not found');
         }

        if (!knowledgeContentEnglish) {
            throw Error('knowledgeenglish.txt is empty or not found');
         }

        if (!knowledgeContentMath) {
            throw Error('knowledgemath.txt is empty or not found');
         }
        if (!knowledgeContentindonesia) {
            throw Error('knowledgeindonesia.txt is empty or not found');
         }

        console.log('Starting building modelfile...');

        const modelFileContent = generateModelfileContent(knowledgeContentjarkom, knowledgeContentEnglish, knowledgeContentMath, knowledgeContentindonesia);

        const pathToModelfile = path.join(__dirname, './Modelfile');

        fs.writeFileSync(pathToModelfile, modelFileContent,
        { encoding: 'utf-8' })

    } catch (error) {
        console.error('Error building modelfile', error.message);
        process.exit(1);
    }
};

buildModelfile();