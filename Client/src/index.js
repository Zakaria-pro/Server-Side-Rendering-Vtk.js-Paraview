// import vtkWSLinkClient from "@Kitware/vtk.js/IO/Core/WSLinkClient";
// import SmartConnect from "wslink/src/SmartConnect";
// import vtkRemoteView from "@Kitware/vtk.js/Rendering/Misc/RemoteView";

// vtkWSLinkClient.setSmartConnectClass(SmartConnect);

// document.body.style.padding = "0";
// document.body.style.margin = "0";

// const divRenderer = document.createElement("div");
// document.body.appendChild(divRenderer);

// const header = document.createElement("h1");
// document.body.appendChild(header);
// header.textContent = "Hello Zakariae";

// divRenderer.style.position = "relative";
// divRenderer.style.width = "100vw";
// divRenderer.style.height = "100vh";
// divRenderer.style.overflow = "hidden";

// const clientToConnect = vtkWSLinkClient.newInstance();

// // Error
// clientToConnect.onConnectionError((httpReq) => {
//   const message =
//     (httpReq && httpReq.response && httpReq.response.error) ||
//     `Connection error`;
//   console.error(message);
//   console.log(httpReq);
// });

// // Close
// clientToConnect.onConnectionClose((httpReq) => {
//   const message =
//     (httpReq && httpReq.response && httpReq.response.error) ||
//     `Connection close`;
//   console.error(message);
//   console.log(httpReq);
// });

// // hint: if you use the launcher.py and ws-proxy just leave out sessionURL
// // (it will be provided by the launcher)
// const config = {
//   application: "cone",
//   sessionURL: "ws://localhost:1234/ws",
// };
// const style = "font-weight: bold; color: green";

// // Connect
// clientToConnect
//   .connect(config)
//   .then((validClient) => {
//     const viewStream = clientToConnect.getImageStream().createViewStream("-1");
//     const view = vtkRemoteView.newInstance({
//       rpcWheelEvent: "viewport.mouse.zoom.wheel",
//       viewStream,
//     });
//     const session = validClient.getConnection().getSession();

//     view.setSession(session);
//     view.setContainer(divRenderer);
//     view.setInteractiveRatio(0.7); // the scaled image compared to the clients view resolution
//     view.setInteractiveQuality(2000); // jpeg quality
//     console.log("%c Connected Successfully to the Server ..", style);

//     window.addEventListener("resize", view.resize);
//   })
//   .catch((error) => {
//     console.error(error);
//   });

import "@Kitware/vtk.js/favicon";

// Load the rendering pieces we want to use (for both WebGL and WebGPU)
import "@Kitware/vtk.js/Rendering/Profiles/Geometry";

import vtkActor from "@Kitware/vtk.js/Rendering/Core/Actor";
import vtkFullScreenRenderWindow from "@Kitware/vtk.js/Rendering/Misc/FullScreenRenderWindow";
import vtkMapper from "@Kitware/vtk.js/Rendering/Core/Mapper";
import vtkSTLReader from "@Kitware/vtk.js/IO/Geometry/STLReader";

// ----------------------------------------------------------------------------
// Example code
// ----------------------------------------------------------------------------

const reader = vtkSTLReader.newInstance();
const mapper = vtkMapper.newInstance({ scalarVisibility: false });
const actor = vtkActor.newInstance();

actor.setMapper(mapper);
mapper.setInputConnection(reader.getOutputPort());

// ----------------------------------------------------------------------------

function update() {
  const fullScreenRenderer = vtkFullScreenRenderWindow.newInstance();
  const renderer = fullScreenRenderer.getRenderer();
  const renderWindow = fullScreenRenderer.getRenderWindow();

  const resetCamera = renderer.resetCamera;
  const render = renderWindow.render;

  renderer.addActor(actor);
  resetCamera();
  render();
}

// ----------------------------------------------------------------------------
// Use a file reader to load a local file
// ----------------------------------------------------------------------------

const myContainer = document.querySelector("body");
const headerContainer = document.createElement("div");
headerContainer.innerHTML = "<h1> Please Upload your STL File </h1>";

const fileContainer = document.createElement("div");
fileContainer.innerHTML = '<input type="file" class="file"/>';
myContainer.appendChild(headerContainer);
myContainer.appendChild(fileContainer);

const fileInput = fileContainer.querySelector("input");

function handleFile(event) {
  event.preventDefault();
  const dataTransfer = event.dataTransfer;
  const files = event.target.files || dataTransfer.files;
  if (files.length === 1) {
    myContainer.removeChild(fileContainer);
    const fileReader = new FileReader();
    fileReader.onload = function onLoad(e) {
      reader.parseAsArrayBuffer(fileReader.result);
      update();
    };
    fileReader.readAsArrayBuffer(files[0]);
  }
}

fileInput.addEventListener("change", handleFile);

// ----------------------------------------------------------------------------
// Use the reader to download a file
// ----------------------------------------------------------------------------

// reader.setUrl(`${__BASE_PATH__}/data/stl/segmentation.stl`, { binary: true }).then(update);
