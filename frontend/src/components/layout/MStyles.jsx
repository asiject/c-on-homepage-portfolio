export const MStyles = {
  // TO-BE: size가 커지면 styles 분리해서 관리
  loginBox: {
    width: "100%",
  },

  // Mobile Header
  header: {
    width: "calc(100vw - 40px)",
    height: "28px",
    padding: "16px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#FFF",
    position: "sticky",
    top: 0,
    zIndex: 500,
    // boxShadow: "0 2px 2px 0 rgb(0 0 0 / 30%)",
  },
  Lnb: {
    width: "40vw",
    height: "100vh",
    position: "absolute",
    top: "0",
    left: "unset",
    zIndex: "490",
    ".MuiDialog-container": {
      width: "calc(100% - 50px)",
      height: "calc(100vh - 16px)",
      position: "absolute !important",
      top: "0",
      left: "50%",
      transform: "translateX(-50%)",
      right: "unset",
      padding: "16px 25px",
      margin: "0 !important",
      background: "white",
      alignItems: "unset",
      ".MuiPaper-root": {
        width: "100%",
        boxShadow: "none !important",
        margin: "0 !important",
        background: "transparent !important",
      },
    },
  },
  LnbButton: {
    minWidth: "0",
    padding: "0",
  },
  closeBtn: {
    color: "#000",
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "24px",
  },
  LnbList: {
    "> button": {
      fontFamily: "NamumSquareRound",
      color: "#000",
      marginBottom: "12px",
      width: "100%",
      fontSize: "16px",
      fontWeight: "300",
      justifyContent: "flex-start",
      textTransform: "none",
    },
    ".now": {
      textDecoration: "underline 2px",
      textUnderlineOffset: "4px",
      fontWeight: "600",
    },
  },
  // container
  container: {
    width: "100%",
    textAlign: "center",
  },

  // home
  homeOpening: {
    width: "100%",
    height: "100vh",
    background: "url('/public/img/top_background_m.webp') no-repeat top center",
    backgroundSize: "100% 100%",
  },
  homeContent: {
    width: "75%",
    padding: "160px 0 0",
    margin: "0 auto",
    textAlign: "center",
  },

  homeLogo: {
    width: "100%",
    margin: "0 auto",
    img: {width: "100%"},
  },
  homeTitle: {
    color: "#fff",
    fontFamily: "NamumSquareRound",
    fontSize: "18px",
    fontWeight: "500",
    margin: "10px 0 110px",
  },
  homeDownloadButton: {
    button: {
      fontSize: "18px",
      fontWeight: "700",
      padding: "10px 36px 6px",
      borderRadius: "18px !important",
      boxShadow: "none",
    },
  },
  //home-content
  contentBoxOdd: {
    width: "100%",
    padding: "25vh 0",
    textAlign: "center",
    margin: "0 auto",
    background: "#FFF",
  },
  contentBoxEven: {
    width: "100%",
    padding: "25vh 0",
    textAlign: "center",
    margin: "0 auto",
    background: "rgba(241, 243, 248, 0.6)",
  },
  contentTitle: {
    width: "25%",
    margin: "0 auto 40px",
    background: "#73D6A4",
    color: "#fff",
    padding: "16px 21px 16px 19px",
    borderRadius: "24px",
    fontSize: "20px",
    fontWeight: "500",
  },
  contentDescription: {
    fontSize: "20px",
    lineHeight: "1.5em",
    marginBottom: "40px",
    color: "#5A687B",
    span: {
      color: "#33B071",
      fontWeight: "500",
    },
  },

  contentDescriptionAfterSlide: {
    fontSize: "20px",
    lineHeight: "1.5em",
    color: "#5A687B",
    span: {
      color: "#33B071",
      fontWeight: "500",
    },
  },

  contentSingle: {
    width: "100%",
    margin: "0 auto 40px",
    img: {
      width: "100%",
      margin: "0 auto",
    },
    textAlign: "center",
  },
  //home-content-캐릭터
  contentBoxCharacter: {
    width: "100%",
    padding: "25vh 0 0",
    textAlign: "center",
    margin: "0 auto",
    background: "#FFF",
  },
  contentSingleCharacter: {
    width: "100%",
    margin: "0 auto",
    img: {
      width: "135% !important",
      position: "relative",
      bottom: "-4px",
      left: "47%",
      transform: "translateX(-50%)",
      margin: "0 auto",
    },
    textAlign: "center",
  },
  // home-content-광장
  playerBox: {
    width: "100%",
    position: "relative",
    ">div": {padding: "0 !important"},
    ".video-react-big-play-button": {display: "none"},
    video: {
      width: "100%",
      borderRadius: "20px",
    },
    ".video-react-control-bar": {
      ".video-react-play-control": {display: "none"},
    },
  },

  sqaureContentBallBox: {
    width: "100%",
    display: "flex",
    margin: "20px 0",
    justifyContent: "center",
    gap: "7%",
    "> div": {
      width: "80px",
      height: "80px",
    },
    "> div > div:hover": {
      background: "rgba(0,0,0,0.1)",
    },
    "> div > div": {
      width: "40px",
      borderRadius: "50%",
      padding: "28px 20px",
      fontSize: "20px",
      color: "#FFF",
      textOverflow: "clip",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textAlign: "center",
      background: "rgba(0,0,0,0.4)",
    },
    ".circle1": {
      background: "url('/public/img/circle1.webp')",
    },
    ".circle2": {
      background: "url('/public/img/circle2.webp')",
    },
    ".circle3": {
      background: "url('/public/img/circle3.webp')",
    },
    ".circle4": {
      background: "url('/public/img/circle4.webp')",
    },
    ".circle5": {
      background: "url('/public/img/circle5.webp')",
    },
    ".circle6": {
      background: "url('/public/img/circle6.webp')",
      "> div": {
        width: "52px !important",
        padding: "28px 14px !important",
      },
    },
  },
  // home-content-공동체
  communitySlider: {
    "> div": {
      width: "100%",
      margin: 0,
      padding: 0,
      border: 0,
      overflow: "hidden",
      position: "relative",
      boxShadow: "0px 2px 2px 0 rgba(0,0,0,0.3)",
      " > div > div": {
        display: "flex",
        position: "relative",
        top: "4px",
      },
      img: {
        width: "auto !important",
        maxHeight: "250px",
      },
      ".slick-current": {
        height: "150px",
      },
      ".slick-arrow.slick-prev, .slick-arrow.slick-next": {
        position: "absolute",
        top: "50%",
        zIndex: "100",

        svg: {
          color: "#333",
          top: "2px",
          position: "relative",
        },
        borderRadius: "50%",
        background: "#FFF",
      },
      ".slick-arrow.slick-next": {
        right: 0,
      },
    },
  },
  // home-content-사랑방
  sarangbangSlider: {
    "> div": {
      width: "100%",
      margin: 0,
      padding: 0,
      border: 0,
      overflow: "hidden",
      position: "relative",
      " > div > div": {
        display: "flex",
      },
      ".slick-track > div": {
        margin: "0 10px",
      },

      ".slick-list": {
        // width: "100%",
        margin: "0 auto",
      },
      ".slick-slide > div": {
        height: "256px",
      },
      img: {
        maxHeight: "250px",
        borderRadius: "20px",
        boxShadow: "0px 3px 3px 0 rgba(0,0,0,0.5)",
      },
      ".slick-arrow.slick-prev, .slick-arrow.slick-next": {
        position: "absolute",
        top: "50%",
        zIndex: "100",

        svg: {
          color: "#333",
          top: "2px",
          position: "relative",
        },
        borderRadius: "50%",
        background: "#FFF",
      },
      ".slick-arrow.slick-next": {
        right: 0,
      },
    },
  },

  // download
  downloadBox: {
    width: "150px",
    margin: "0 auto",
    padding: "150px 0",
    ul: {
      display: "flex",
      flexDirection: "column",
      textAlign: "center",
      margin: "0 auto",
      fontSize: "20px",
      fontFamily: "NanumSquareRound",
      fontWeight: "100",
      li: {
        margin: "8px 0",
        display: "flex",
        justifyContent: "space-around",
        button: {
          width: "100%",
          fontSize: "18px",
          fontFamily: "NanumSquareRound",
          fontWeight: "500",
          padding: "10px 20px",
          borderRadius: "18px !important",
          boxShadow: "none",
        },
        img: {width: "100%"},
      },
      "li.between": {
        marginBottom: "52px",
      },
    },
  },
  //notice, qna(ask) 따로 빼서 관리

  //sponsor
  sponsorBox: {
    padding: "60px 0 60px",
  },
  sponsorTitle: {
    width: "100%",
    color: "#73D6A4",
    fontSize: "20px",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: "40px",
  },
  sponsorList: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  //bottom
  bottomBox: {
    display: "flex",
    flexDirection: "column",
    textAlign: "center",
    fontFamily: "nanumSquareRound",
    fontWeight: "300",
    background: "rgba(241, 243, 248, 0.6)",
    padding: "60px 0 60px",
  },
  bottomLogo: {
    textAlign: "center",
    img: {
      width: "100px",
      margin: "0 auto",
    },
    marginBottom: "60px",
  },
  bottomContentBox: {
    display: "flex",
    alignItems: "center",
    margin: "0 auto 60px",
  },
  copyright: {
    color: "#1A1A1A",
    fontSize: "12px",
    fontStyle: "normal",
    lineHeight: "30px",
    margin: "0 auto",
  },

  serviceGuideLink: {
    a: {
      color: "#1A1A1A",
      textDecoration: "underline",
      textDecorationColor: "#1A1A1A",
    },
    ".first-child": {
      paddingRight: "6px",
      marginRight: "6px",
      borderRight: "1px solid black",
    },
  },
  localeBox: {
    padding: "0 !important",
    div: {
      width: "calc(100% - 20px)",
      padding: "10px",
      borderBottom: "1px solid black",
    },
  },
  localeMenu: {
    li: {background: "#FFF"},
    "li:hover": {background: "#CCC"},
  },
};
