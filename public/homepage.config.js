// What the homepage (index.html) shows. Change a line, save it and reload the page.
// This only changes what the page says. It doesn't switch anything on in nearGPU.
window.HOMEPAGE = {
  // true shows a cloud, false hides it. The enabled ones appear on the first screen and in
  // the example command. Keep at least two on: the page says you can choose.
  clouds: {
    RunPod: true,
    "Akash Network": false, // until nearGPU can accept an offer there and start a machine
    OpenStack: false, // until nearGPU can renew its login, so that it can always delete the server
    "Prime Intellect": false, // until its API can create machines again, or nearGPU uses another way
    "AWS EC2": true,
  },

  // With true, one model's list holds the enabled clouds in order, the page says that nearGPU
  // asks the next cloud when the first has no GPU free, and the second GPU on the first screen
  // comes from that next cloud.
  asksNextCloud: true,
};
