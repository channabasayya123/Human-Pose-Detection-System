let video;
let poseNet;
let pose;

function setup() {
  createCanvas(640, 480);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  poseNet = ml5.poseNet(video, modelLoaded);
  poseNet.on('pose', gotPoses);
}

function modelLoaded() {
  console.log("PoseNet Model Loaded");
}

function gotPoses(results) {
  if (results.length > 0) {
    pose = results[0].pose;
  }
}

function draw() {
  image(video, 0, 0);

  if (pose) {
    fill(255, 0, 0);
    noStroke();

    for (let i = 0; i < pose.keypoints.length; i++) {
      let x = pose.keypoints[i].position.x;
      let y = pose.keypoints[i].position.y;
      ellipse(x, y, 10, 10);
    }
  }
}