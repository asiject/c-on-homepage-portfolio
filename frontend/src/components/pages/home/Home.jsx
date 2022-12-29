import React from "react";
import {useNavigate} from "react-router-dom";
import ReactPlayer from "react-player";
import Slider from "react-slick";
import {useIntl} from "react-intl";

import {Box, Button} from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import {styles} from "../../layout/styles";

export default function Home() {
  const navigate = useNavigate();
  const {formatMessage} = useIntl();

  const communitySliderSetting = {
    infinite: true,
    dots: false,
    speed: 3000,
    slideToShow: 3,
    centerMode: true,
    autoplay: true,
    autoplaySpeed: 100,
    prevArrow: <LeftArrow />,
    nextArrow: <RightArrow />,
  };

  const sarangbangSliderSetting = {
    infinite: true,
    dots: false,
    speed: 1000,
    slideToShow: 3,
    centerMode: true,
    autoplay: false,
    autoplayspeed: 3000,
    prevArrow: <LeftArrow />,
    nextArrow: <RightArrow />,
  };
  function LeftArrow(props) {
    const {className, style, onClick} = props;
    return (
      <div className={className} style={{...style}} onClick={onClick}>
        <KeyboardArrowLeftIcon />
      </div>
    );
  }
  function RightArrow(props) {
    const {className, style, onClick} = props;
    return (
      <div className={className} style={{...style}} onClick={onClick}>
        <KeyboardArrowRightIcon />
      </div>
    );
  }
  return (
    <Box sx={{padding: 0, margin: 0, border: 0, overflow: "hidden"}}>
      <Box sx={styles.container}>
        <Box sx={styles.homeOpening}>
          <Box sx={styles.homeContent}>
            <Box sx={styles.homeLogo}>
              <Box component="img" src="/public/img/home-logo.webp" alt="C-ON logo" />
            </Box>
            <Box sx={styles.homeTitle}>{formatMessage({id: "home.catchphrase"})}</Box>
            <Box sx={styles.homeDownloadButton}>
              <Button variant="contained" onClick={() => navigate("/download")}>
                {formatMessage({id: "home.download"})}
              </Button>
            </Box>
          </Box>
        </Box>
        <Box sx={styles.contentBoxCharacter}>
          <Box>
            <Box sx={styles.contentTitle}>{formatMessage({id: "home.character"})}</Box>
            <Box sx={styles.contentDescription}>
              <Box>{formatMessage({id: "home.character.description1"})}</Box>
              <Box>
                <Box component="span">{formatMessage({id: "home.character.description2"})}</Box>
                {formatMessage({id: "home.character.description3"})}
              </Box>
            </Box>
            <Box sx={styles.contentSingleCharacter}>
              <Box component="img" src="/public/img/character.webp" alt="c-on signature character" />
            </Box>
          </Box>
        </Box>
        <Box sx={styles.contentBoxSquare}>
          <Box>
            <Box sx={styles.contentTitle}>{formatMessage({id: "home.square"})}</Box>
            <Box sx={styles.contentDescription}>
              <Box>
                <Box component="span">{formatMessage({id: "home.square.description1"})}</Box>
                {formatMessage({id: "home.square.description2"})}
              </Box>
              <Box>{formatMessage({id: "home.square.description3"})}</Box>
            </Box>
            <Box sx={styles.sqaureContentBallBox}>
              <Box className="circle1">
                <Box>{formatMessage({id: "home.square.circle1"})}</Box>
              </Box>
              <Box className="circle2">
                <Box>{formatMessage({id: "home.square.circle2"})}</Box>
              </Box>
              <Box className="circle3">
                <Box>{formatMessage({id: "home.square.circle3"})}</Box>
              </Box>
              <Box className="circle4">
                <Box>{formatMessage({id: "home.square.circle4"})}</Box>
              </Box>
              <Box className="circle5">
                <Box>{formatMessage({id: "home.square.circle5"})}</Box>
              </Box>
              <Box className="circle6">
                <Box>{formatMessage({id: "home.square.circle6"})}</Box>
              </Box>
            </Box>
            <Box sx={styles.contentSingleSquare}>
              <Box sx={styles.playerBox}>
                <ReactPlayer url="/public/video/square.mp4" controls={true} width="100%" height="100%" />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box sx={styles.contentBoxOdd}>
          <Box>
            <Box sx={styles.contentTitle}>{formatMessage({id: "home.community"})}</Box>{" "}
            <Box sx={styles.contentDescription}>
              <Box>
                <Box component="span">{formatMessage({id: "home.community.description1"})}</Box>,
              </Box>
              <Box>{formatMessage({id: "home.community.description2"})}</Box>
              <Box>{formatMessage({id: "home.community.description3"})}</Box>
            </Box>
            <Box sx={styles.contentSingle}>
              <Box sx={styles.communitySlider}>
                <Slider {...communitySliderSetting}>
                  <img src="/public/img/community1.webp" alt="" />
                  <img src="/public/img/community2.webp" alt="" />
                  <img src="/public/img/community3.webp" alt="" />
                </Slider>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box sx={styles.contentBoxEven}>
          <Box>
            <Box sx={styles.contentTitle}>{formatMessage({id: "home.partyplay"})}</Box>
            <Box sx={styles.contentDescription}>
              <Box>
                <Box component="span">{formatMessage({id: "home.partyplay.description1"})}</Box>
              </Box>
              <Box>{formatMessage({id: "home.partyplay.description2"})}</Box>
            </Box>
            <Box sx={styles.contentSingle}>
              <Box sx={styles.playerBox}>
                <ReactPlayer url="/public/video/partyplay.mp4" controls={true} width="100%" height="100%" />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box sx={styles.contentBoxOdd}>
          <Box>
            <Box sx={styles.contentTitle}>{formatMessage({id: "home.sarangbang"})}</Box>
            <Box sx={styles.contentDescription}>
              <Box>{formatMessage({id: "home.sarangbang.description1"})}</Box>
              <Box>
                <Box component="span">{formatMessage({id: "home.sarangbang.description2"})}</Box>
              </Box>
            </Box>
            <Box sx={styles.contentSingle}>
              <Box sx={styles.sarangbangSlider}>
                <Slider {...sarangbangSliderSetting}>
                  <img src="/public/img/sarangbang1.webp" alt="" />
                  <img src="/public/img/sarangbang2.webp" alt="" />
                  <img src="/public/img/sarangbang3.webp" alt="" />
                  <img src="/public/img/sarangbang4.webp" alt="" />
                </Slider>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box sx={styles.contentBoxEven}>
          <Box>
            <Box sx={styles.contentTitle}>{formatMessage({id: "home.cinema"})}</Box>
            <Box sx={styles.contentDescription}>
              <Box>{formatMessage({id: "home.cinema.description1"})}</Box>
              <Box>
                <Box component="span">{formatMessage({id: "home.cinema.description2"})}</Box>
              </Box>
            </Box>
            <Box sx={styles.contentSingle}>
              <Box sx={styles.playerBox}>
                <ReactPlayer url="/public/video/cinema.mp4" controls={true} width="100%" height="100%" />
              </Box>
            </Box>
          </Box>
        </Box>
        {/*  */}
        <Box sx={styles.sponsorBox}>
          <Box sx={styles.sponsorTitle}>{formatMessage({id: "home.donation"})}</Box>
          <Box sx={styles.sponsorList}>
            <Box>
              <img src="/public/img/atomy.webp" alt="atomy" />
            </Box>
            <Box>
              <img src="/public/img/jesus-film.webp" alt="Jesus File Project" />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
