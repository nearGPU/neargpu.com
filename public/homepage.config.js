// What the homepage (index.html) shows. Change a line, save it and reload the page.
// This only changes what the page says. It doesn't switch anything on in nearGPU.
window.HOMEPAGE = {
  // true shows a cloud, false hides it. The first one that is on also appears on the first
  // screen and in the example command. Keep at least two on: the page says you can choose.
  clouds: {
    RunPod: true,
    "Akash Network": false, // until nearGPU can accept an offer there and start a machine
    OpenStack: false, // until nearGPU can renew its login, so that it can always delete the server
    "Prime Intellect": false, // until its API can create machines again, or nearGPU uses another way
    "AWS EC2": true,
  },

  // Can one model's list hold different clouds, such as RunPod and then AWS EC2? Not yet: the
  // whole list shares one GPU type, and each cloud names its GPUs differently.
  // With true, the page says that nearGPU asks the next cloud when the first has no GPU free,
  // and the second GPU on the first screen comes from that next cloud.
  asksNextCloud: false,
};
