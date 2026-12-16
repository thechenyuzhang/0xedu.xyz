import "./App.css";
import React, { useState } from "react";
import styled from "styled-components";
import FileUpload from "@mui/icons-material/FileUpload";
import Button from "@mui/material/Button";
import ParticlesBg from "particles-bg";

function App() {
  const CATCH_PHRASE = "Explore a meme preview.";
  const DESCRIPTION =
    "Choose a local image and compare its preview with sample memes.";

  const MsgContainer = styled.div`
    min-height: 800px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  `;

  const HeaderMsg = styled.h1`
    font: "opensans-bold", sans-serif;
    color: #fff;
    letter-spacing: -2px;
    margin: 0 auto 18px auto;
    width: 80%;
  `;
  const SecondaryHeaderMsg = styled.h3`
    font: 27px/1.9em "librebaskerville-regular", serif;
    color: #ddd;
    margin: 0 auto;
    width: 70%;
  `;
  const ImagePreview = styled.img`
    width: 200px;
    height: 200px;
  `;
  const StepsContainer = styled.div`
    display: flex;
    margin-bottom: 20px;
  `;
  const ResultContainer = styled.div``;
  const Step = styled.div`
    margin-right: 20px;
    margin-bottom: 10px;
    font-weight: bold;
  `;
  const ImageList = styled.div``;

  const [file, setFile] = useState();
  const handleFileUpload = (e) => {
    const image = e.target.files[0];
    if (image) setFile(URL.createObjectURL(image));
  };

  React.useEffect(() => () => {
    if (file) URL.revokeObjectURL(file);
  }, [file]);

  const itemData = [
    {
      img: "gifs/cat1.gif",
      title: "cat1",
    },
    {
      img: "gifs/cat2.gif",
      title: "cat2",
    },
    {
      img: "gifs/cat3.gif",
      title: "cat3",
    },
  ];

  return (
    <div className="">
      <header className="App-header">
        <MsgContainer>
          <HeaderMsg>{CATCH_PHRASE}</HeaderMsg>
          <SecondaryHeaderMsg>{DESCRIPTION}</SecondaryHeaderMsg>
        </MsgContainer>
        <ParticlesBg type="circle" bg={true} num={200} />
      </header>
      <div className="main">
        <StepsContainer>
          <Step>Pick an image</Step>
          <Button variant="contained" component="label">
            Upload
            <input
              hidden
              accept="image/*"
              type="file"
              onChange={handleFileUpload}
            />
            <FileUpload></FileUpload>
          </Button>
        </StepsContainer>
        <StepsContainer>
          <Step>Preview</Step>
          {file && <ImagePreview src={file} alt="Selected image" />}
        </StepsContainer>
        <ResultContainer>
          <Step>Example memes</Step>
          <ImageList>
            {itemData.map((item) => (
              <ImagePreview key={item.img} alt="Example meme" src={file ? item.img : undefined} />
            ))}
          </ImageList>
        </ResultContainer>
      </div>
    </div>
  );
}

export default App;
