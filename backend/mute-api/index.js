const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.post('/mute-video', upload.single('video'), (req, res) => {
  const inputPath = req.file.path;
  const outputPath = `output/muted-${Date.now()}.mp4`;
  /*
  ************ LOCAL SETUP ************

  const ffmpegPath =
    'C:\\Users\\PERFORMAX\\Downloads\\ffmpeg-2025-12-24-git-abb1524138-full_build\\ffmpeg-2025-12-24-git-abb1524138-full_build\\bin\\ffmpeg.exe';

  const cmd = `"${ffmpegPath}" -i "${inputPath}" -an "${outputPath}"`;
  
  */

  const cmd = `ffmpeg -i "${inputPath}" -an "${outputPath}"`;


  exec(cmd, (err) => {
    fs.unlinkSync(inputPath);

    if (err) {
      console.error(err);
      return res.status(500).send('FFmpeg error');
    }

    res.download(outputPath, () => {
      fs.unlinkSync(outputPath);
    });
  });
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});
