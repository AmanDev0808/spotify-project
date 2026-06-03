// const ImageKit = require("@imagekit/nodejs");



// const imagekit = new ImageKit({
//     publicKey: process.env.IMAGEKIT_PUBLICKEY,
//     privateKey: process.env.IMAGEKIT_PRIVATEKEY,
//     urlEndpoint: process.env.IMAGEKIT_URLKEY
// });


// async function uploadFile(file) {
//     const result = await imagekit.upload({
//         file,
//         fileName: "music_" + Date.now(),
//         folder: "/yt-complete-backend/music"
//     });

//     return result;
// }

// module.exports = { uploadFile }
const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLICKEY,
    privateKey: process.env.IMAGEKIT_PRIVATEKEY,
    urlEndpoint: process.env.IMAGEKIT_URLKEY
});

async function uploadFile(file) {
    const result = await imagekit.files.upload({
        file: file,
        fileName: `music_${Date.now()}.mp3`,
        folder: "/yt-complete-backend/music"
    });

    return result;
}

module.exports = { uploadFile };