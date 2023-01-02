export const noticeStyles = {
  //notice
  noticeBox: {
    width: "100%",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
  },
  contentBox: {
    width: "calc(100% - 48px)",
    padding: "0px 24px 40px",
    // background: "url('/public/img/notice-background.webp') top center no-repeat",
    // backgroundSize: "cover",
  },
  contentBoxMobile: {
    width: "calc(100% - 48px)",
    padding: "40px 24px 40px",
  },
  noticeHeader: {
    width: "100%",
    padding: "40px 0px 0px",
    wordBreak: "keep-all",
    borderRadius: "16px",
    lineHeight: "1.25em",
    fontSize: "28px",
    fontFamily: "NanumSquareRound",
    fontWeight: "800",
    textAlign: "center",
    color: "#333",
    margin: "60px 0 60px",
  },
  noticeTitle: {
    width: "100%",
    padding: "20px 0",
    wordBreak: "keep-all",
    lineHeight: "1.25em",
    fontSize: "22px",
    fontFamily: "NanumSquareRound",
    fontWeight: "500",
    textAlign: "center",
    color: "#333",
    margin: "20px 0 0px",
    background: "#E9F9F1",
    borderBottom: "2px solid #1A1A1A",
  },
  noticeWritingInfo: {
    textAlign: "right",
    padding: "10px 0",
    color: "#AAA",
    fontSize: "14px",
    span: {
      margin: "8px",
    },
  },
  noticeContent: {
    width: "calc(100% - 32px)",
    padding: "40px 20px",
    color: "#000",
    borderBottom: "2px solid #CCC",
    // background: "rgba(0,0,0,0.2)",
    // borderBottom: "16px double rgba(0,0,0,0.5)",
  },
  hiddenBox: {
    width: "100%",
    padding: "120px 0 32px",
    button: {
      fontSize: "20px",
      fontWeight: "800",
      padding: "8px 20px 8px 32px",
      borderRadius: "24px",
      svg: {
        fontSize: "40px",
      },
    },
  },

  listBox: {
    width: "100%",
    margin: "0 auto 100px",
    textAlign: "center",
    background: "#FFF",
    // borderTop: "1px solid #1A1A1A",
    ".queue": {
      fontSize: "20px",
      padding: "32px",
      maxWidth: "36px",
      textOverflow: "clip",
      overflow: "hidden",
      whiteSpace: "nowrap",
    },
    "> div": {
      width: "calc(100% - 80px)",
      fontSize: "16px",
      padding: "24px 40px 20px",
      display: "flex",
      justifyContent: "space-between",
      textAlign: "center",
    },
  },
  listHeader: {
    background: "#E9F9F1",
    borderRadius: "24px",
  },
  listItem: {
    borderBottom: "1px solid #1A1A1A",
    "> div": {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    ".title": {
      textAlign: "left",
    },
    ".date": {
      fontSize: "12px",
      color: "#808080",
    },
  },
  listNumber: {
    width: "5%",
  },
  listCategory: {
    width: "10%",
  },
  listTitle: {
    width: "65%",
    padding: "0 5%",
  },
  listDate: {
    width: "10%",
  },
  pagingBox: {
    maxWidth: "450px",
    textAlign: "center",
    margin: "20px auto",
  },
  searchBox: {
    // maxWidth: "450px",
    margin: "0 auto",
    "> div": {
      width: "100%",
      maxWidth: "50vw",
      p: "2px 10px",
      display: "flex",
      alignItems: "center",
      // justifyContent: "left",
      borderRadius: "20px",
      border: "1px solid #ccc",
      boxShadow: "none",
      margin: "0 auto",
    },
  },
  none: {display: "none"},
};
