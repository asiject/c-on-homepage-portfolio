export const styles = {
  loginBox: {
    width: "100%",
  },

  // header
  header: {
    width: "calc(100vw - 64px)",
    height: "36px",
    padding: "12px 20px 12px 44px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#FFF",
    position: "sticky",
    top: 0,
    zIndex: 500,
  },
  menubar: {
    display: "flex",
    cursor: "pointer",
    padding: 0,
    height: "36px",
    "> button ": {
      color: "#000",
      width: "120px",
      textTransform: "none",
    },
    "button:hover": {
      background: "#FFF",
    },
    ".now, .now:hover": {
      textDecoration: "underline 3px",
      textUnderlineOffset: "3px",
      fontWeight: "bolder",
    },
    ".qna": {
      width: "80px",
    },
  },

  // common
  // alert
  alertBox: {
    margin: "33vh auto 0",
    width: "240px",
    background: "#FFF",
    textAlign: "center",
    borderRadius: "16px",
  },
  alertHeader: {
    "> div": {
      display: "flex",
      alignItems: "center",
      color: "#FFF",
      borderTopLeftRadius: "16px",
      borderTopRightRadius: "16px",
      fontWeight: "bold",
      textIndent: "-2px",
      letterSpacing: "1px",
      padding: "12px 16px",
      svg: {marginRight: "12px"},
    },
  },
  alertMessage: {
    padding: "16px 16px 8px",
    textAlign: "left",
  },
  alertContent: {
    padding: "8px 16px 16px",
    textAlign: "right",
  },
  // container
  container: {
    width: "100%",
    margin: "0 auto",
  },
  containerMax1000: {
    maxWidth: "1000px",
    margin: "0 auto",
  },
  containerMax800: {
    maxWidth: "800px",
    margin: "0 auto",
  },

  // home
  homeOpening: {
    width: "100%",
    background: "url('/public/img/top_background.webp') no-repeat top center",
    backgroundSize: "cover",
  },
  homeContent: {
    width: "100%",
    padding: "100px 0",
    display: "flex",
    flexDirection: "column",
    "> div": {textAlign: "center"},
  },

  homeLogo: {
    width: "100%",
  },
  homeTitle: {
    color: "#fff",
    fontFamily: "NanumSquareRound",
    fontSize: "22px",
    fontWeight: "300",
    margin: "40px 0 20px",
  },
  homeDownloadButton: {
    button: {
      fontSize: "18px",
      fontFamily: "NanumSquareRound",
      fontWeight: "500",
      padding: "8px 36px",
      borderRadius: "18px !important",
      color: "#333",
      background: "#FFF",
      boxShadow: "none",
    },
    "button:hover": {
      color: "#FFF",
      background: "#73D6A4",
      boxShadow: "none",
    },
  },
  //home-content
  contentBoxOdd: {
    width: "100%",
    padding: "120px 0 0",
    textAlign: "center",
    margin: "0 auto",
    background: "#FFF",
  },
  contentBoxEven: {
    width: "100%",
    padding: "120px 0 0",
    textAlign: "center",
    margin: "0 auto",
    background: "rgba(241, 243, 248, 0.6)",
  },

  contentTitle: {
    width: "fit-content",
    margin: "0 auto 30px",
    background: "#73D6A4",
    color: "#fff",
    padding: "18px 36px 14px",
    fontSize: "19px",
    fontWeight: "800",
    borderRadius: "18px",
    fontFamily: "NanumSquareRound",
  },
  contentDescription: {
    fontSize: "32px",
    fontWeight: "300",
    marginBottom: "60px",
    fontFamily: "NanumSquareRound",
    color: "#5A687B",
    span: {
      color: "#33B071",
      fontWeight: "bold",
    },
    div: {
      marginBottom: "10px",
    },
  },

  contentSingle: {
    width: "100%",
    margin: "0 auto",
    paddingBottom: "120px",
    img: {
      margin: "0 auto",
    },
    video: {
      aspectRatio: "16/9",
      maxHeight: "60vh",
      maxWidth: "106vh",
    },
    textAlign: "center",
  },
  //home-content-캐릭터
  contentBoxCharacter: {
    width: "100%",
    padding: "calc(25vh - 60px) 0 0",
    textAlign: "center",
    margin: "0 auto",
    background: "#FFF",
  },
  contentSingleCharacter: {
    width: "80%",
    margin: "0 auto",
    img: {
      width: "100% !important",
      maxWidth: "1148px",
      position: "relative",
      bottom: "-4px",
      // left: "50%",
      // transform: "translateX(-50%)",
      margin: "0 auto",
    },
    textAlign: "center",
  },
  // home-content-광장
  contentBoxSquare: {
    width: "100%",
    padding: "120px 0",
    textAlign: "center",
    margin: "0 auto",
    background: "rgba(241, 243, 248, 0.6)",
  },
  contentSingleSquare: {
    width: "100%",
    img: {
      width: "100%",
      margin: "0 auto",
    },
  },
  playerBox: {
    width: "60%",
    minWidth: "600px",
    textAlign: "center",
    position: "relative",
    margin: "0 auto",
    video: {
      borderRadius: "20px",
    },
    ">div": {padding: "0 !important", margin: "0 auto"},
  },
  sqaureContentBallBox: {
    width: "60%",
    minWidth: "600px",
    display: "flex",
    margin: "0 auto 30px",
    justifyContent: "space-between",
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
      padding: "30px 20px",
      fontSize: "20px",
      lineHeight: "20px",
      color: "#FFF",
      textOverflow: "clip",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textAlign: "center",
      background: "rgba(0,0,0,0.4)",
    },
    ".circle1": {
      background: "url('/public/img/circle1.webp') center center no-repeat",
      backgroundSize: "cover",
    },
    ".circle2": {
      background: "url('/public/img/circle2.webp') center center no-repeat",
      backgroundSize: "cover",
    },
    ".circle3": {
      background: "url('/public/img/circle3.webp') center center no-repeat",
      backgroundSize: "cover",
    },
    ".circle4": {
      background: "url('/public/img/circle4.webp') center center no-repeat",
      backgroundSize: "cover",
    },
    ".circle5": {
      background: "url('/public/img/circle5.webp') center center no-repeat",
      backgroundSize: "cover",
    },
    ".circle6": {
      background: "url('/public/img/circle6.webp') center center no-repeat",
      backgroundSize: "cover",
      "> div": {
        width: "48px !important",
        padding: "30px 16px !important",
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
      " > div > div": {
        display: "flex",
        position: "relative",
        top: "4px",
      },
      ".slick-arrow.slick-prev, .slick-arrow.slick-next": {
        position: "absolute",
        top: "45%",
        zIndex: "100",
        svg: {
          color: "#333",
          top: "2px",
          height: "1.25rem",
          position: "relative",
        },
        borderRadius: "50%",
        background: "#FFF",
      },
      ".slick-arrow.slick-next": {
        right: 0,
      },
      ".slick-list": {
        maxWidth: "890px",
        margin: "0 auto",
      },
      ".slick-slide div": {
        margin: "0 auto",
        img: {
          aspectRatio: "16/9",
          maxWidth: "890px",
          maxHeight: "500px",
        },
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
        position: "relative",
        top: "4px",
      },
      ".slick-slide > div": {
        margin: "0 40px",
      },
      img: {
        aspectRatio: "1/1",
        maxWidth: "600px",
        maxHeight: "600px",
        borderRadius: "20px",
      },
      ".slick-list": {
        width: "calc(100% / 3)",
        margin: "0 auto",
      },
      ".slick-arrow.slick-prev, .slick-arrow.slick-next": {
        position: "absolute",
        top: "45%",
        zIndex: "100",
        svg: {
          color: "#333",
          top: "2px",
          height: "1.25rem",
          position: "relative",
        },
        borderRadius: "50%",
        background: "#FFF",
      },
      ".slick-arrow.slick-prev": {
        left: 4,
      },
      ".slick-arrow.slick-next": {
        right: 4,
      },
    },
  },

  // download
  downloadBox: {
    padding: "150px 0",
    "> ul": {
      width: "100px",
      display: "flex",
      justifyContent: "center",
      gap: "156px",
      margin: "0 auto",
      li: {
        width: "100%",
        margin: "8px 0",
        display: "flex",
        justifyContent: "space-between",
        color: "#5A687B",
        fontSize: "20px",
        fontFamily: "NanumSquareRound",
        fontWeight: "300",
        img: {width: "100%", maxWidth: "100px", margin: "0 auto"},
      },
      "li > ul": {
        display: "flex",
        flexDirection: "column",
      },
      "li.between": {
        marginBottom: "52px",
      },
    },
  },

  //sponsor
  sponsorBox: {
    padding: "60px 0",
  },
  sponsorTitle: {
    width: "100%",
    color: "#73D6A4",
    fontSize: "28px",
    fontWeight: "900",
    textAlign: "center",
    marginBottom: "30px",
  },
  sponsorList: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  //bottom
  bottomBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "nanumSquareRound",
    fontWeight: "300",
    background: "rgba(241, 243, 248, 0.6)",
    color: "#5A687B",
    padding: "90px 0",
  },
  bottomBoxColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "nanumSquareRound",
    fontWeight: "300",
    background: "rgba(241, 243, 248, 0.6)",
    padding: "44px 0 60px",
  },
  bottomLogo: {
    marginRight: "20px",
  },
  copyright: {
    color: "#1A1A1A",
    fontSize: "12px",
    fontStyle: "normal",
    lineHeight: "20px",
    margin: "0 80px 0 60px",
  },
  copyrightColumn: {
    color: "#1A1A1A",
    fontSize: "14px",
    fontStyle: "normal",
    lineHeight: "30px",
    margin: "20px auto",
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
  localeMenu: {
    li: {background: "#FFF"},
    "li:hover": {background: "#CCC"},
  },
};
