const video = document.getElementById('video');
navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
  video.srcObject = stream;
});

function capture() {
  const canvas = document.getElementById('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext('2d');
  context.drawImage(video, 0, 0);

  const dataURL = canvas.toDataURL('image/jpeg');
  fetch('/detect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: dataURL })
  })
  .then(response => response.json())
  .then(data => {
    document.getElementById('result').innerHTML = `
      <p>Detected Emotion: <strong>${data.emotion}</strong></p>
      <a href="${data.song}" target="_blank">Play Song</a>
    `;
  });
}
