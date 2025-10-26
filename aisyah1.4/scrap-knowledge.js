const fs = require('fs');
const path = require('path');

const scrapKnowledge = () => {
    const knowledgeDir = path.join(__dirname, './knowledge');

    const isDirExists = fs.existsSync(knowledgeDir);

    if (!isDirExists) {
        console.error('Knowledge directory does not exist.');
        return;
    }

    console.log('scriping knowledge from directory:', knowledgeDir);

    const files = fs.readdirSync(knowledgeDir);

    console.log('Found files:', files);


    let knowledgestring = ``;

    for (let i = 0; i < files.length; i++) {
        const filePath = path.join(knowledgeDir, files[i]);

        const content = fs.readFileSync(filePath, 'utf-8');

        if (content.length <= 400) {
            throw new Error(`file ${files[i]} is too short for knowledge base`);
        }

        knowledgestring += `file: ${files[i]}\content:${content}\n\n`;

        if (i < files.length - 1) {
            knowledgestring += '---------------\n\n';
        }
    }

        const outputPath = path.join(__dirname, `knowledge-base.txt`)
        
        fs.writeFileSync(outputPath, knowledgestring, 'utf-8');
};

scrapKnowledge();