export const askStyles = {
  //qna
  //common

  contentHeader: {
    fontSize: "28px",
    fontFamily: "NanumSquareRound",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "80px",
    color: "#333",
  },

  //faq
  faqBox: {
    padding: "100px 0",
    color: "#1A1A1A",
    ".MuiPaper-root": {
      margin: 0,
      ".MuiAccordionSummary-expandIconWrapper": {
        svg: {
          fill: "#1A1A1A",
          fontSize: "32px",
        },
      },
    },
  },
  askListBox: {
    width: "100%",
    ".MuiAccordionSummary-root": {
      borderBottom: "1px solid #CCC",
    },
    ".MuiAccordionSummary-root.Mui-expanded": {
      borderBottom: "3px solid #666",
    },
    ".Mui-expanded": {
      boxShadow: "none",
    },
    ".MuiPaper-root": {
      boxShadow: "none",
    },
  },
  faqHeader: {
    fontSize: "16px",
    fontWeight: "bold",
    padding: "20px 30px",
    color: "#333",
  },
  faqContent: {
    fontSize: "16px",
    padding: "20px 30px",
    textAlign: "left",
    color: "#5A687B",
    border: "0 !important",
  },
  //ask
  askBox: {
    padding: "100px 0 200px",
    input: {
      height: "24px",
      padding: "2px 12px",
      borderRadius: "12px",
      background: "transparent",
    },
    "div.email": {
      display: "flex",
      alignItems: "center",
      span: {margin: "0 6px", fontSize: "24px"},
    },
    "div.MuiInputBase-root": {
      borderRadius: "12px !important",
    },
    ".MuiInputBase-root:before": {
      border: 0,
    },
    ".MuiInputBase-root:hover": {
      border: 0,
    },
    fieldset: {
      top: 0,
      legend: {
        display: "none",
      },
    },
  },
  askContentBox: {
    padding: "0 30px",
    div: {
      width: "100%",
      textAlign: "left",
    },
  },
  askContentHeader: {
    width: "100%",
    textAlign: "left",
    marginBottom: "14px",
    span: {
      color: "#F8938E",
    },
  },
  askInputBox: {
    marginBottom: "30px",
    "legend span": {
      margin: 0,
    },
  },
  askTextBox: {
    marginBottom: "30px",
    ".MuiInputBase-root": {padding: "14px"},
  },
  askSelectBox: {
    marginBottom: "30px",
    div: {
      height: "28px",
    },
  },
  askFileBox: {
    width: "100%",
    display: "flex",
    div: {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "#B3B3B3",
      padding: "8px 12px 9px",
      border: "1px solid rgba(0,0,0,0.23)",
      borderRadius: "12px",
    },
    button: {
      borderRadius: "6px",
      color: "#E6E6E6",
      fontFamily: "NanumSquareRound",
      background: "#808080",
      fontSize: "14px",
      fontWeight: "400",
    },
  },
  askButton: {
    marginTop: "20px",
    textAlign: "center !important",
    button: {
      fontSize: "18px",
      fontFamily: "NanumSquareRound",
      fontWeight: "500",
      padding: "8px 36px",
      borderRadius: "18px !important",
      border: "2px solid #73D6A4 !important",
      boxShadow: "none",
    },
  },
  pagingBox: {
    maxWidth: "450px",
    textAlign: "center",
    margin: "20px auto",
    ul: {
      width: "100%",
      display: "flex",
      justifyContent: "space-around",
      li: {padding: "2px 6px"},
      "li.now": {
        background: "#73D6A4",
        borderRadius: "50%",
        color: "#FFF",
      },
    },
  },
  searchBox: {
    "> div": {
      p: "2px 4px",
      display: "flex",
      alignItems: "left",
      justifyContent: "left",
      borderRadius: "14px",
      border: "1px solid rgba(0,0,0,0.23)",
      boxShadow: "none",
      margin: "0 auto",
    },
  },

  // File Upload Component
  fileWrapper: {
    width: "80vw",
    height: "100vh",
    position: "absolute",
    top: "0",
    left: "unset",
    zIndex: "1001",
    ".MuiDialog-container": {
      width: "calc(100% - 16px)",
      height: "100vh",
      position: "absolute !important",
      top: "0",
      left: "50%",
      transform: "translateX(-50%)",
      right: "unset",
      padding: "0px 8px",
      margin: "0 !important",
      background: "white",
      alignItems: "unset",
      ".MuiPaper-root": {
        width: "100%",
        height: "100%",
        minHeight: "100%",
        boxShadow: "none !important",
        margin: "0 !important",
        background: "transparent !important",
      },
    },
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  },
  fileButtonGroup: {
    display: "flex",
    width: "100%",
    margin: "8px auto",
    justifyContent: "space-between",
    button: {
      width: "30%",
      padding: "8px",
      cursor: "pointer",
    },
  },
  fileListArea: {
    width: "100%",
    background: "white",
  },
  fileSortableArea: {
    width: "100%",
    overflow: "auto",
    borderBottom: "1px solid #ccc",
  },
  sortableList: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    padding: 0,
    margin: 0,
  },

  SortableItemThumbnail: {
    minHeight: "80px",
    display: "flex",
    justifyContent: "space-between",
    borderTop: "1px solid #ccc",
    zIndex: 1110,
    margin: 0,
    padding: 0,
    textAlign: "center",
    img: {
      maxWidth: "80px",
      maxHeight: "60px",
      margin: "8px",
    },
  },
  sortableListItem: {
    minHeight: "80px",
    display: "flex",
    justifyContent: "space-between",
    borderTop: "1px solid #ccc",
    backgroundColor: "white",
    zIndex: 1110,
    margin: 0,
    padding: 0,
    textAlign: "center",
    marginBottom: "4px",
    img: {
      maxWidth: "80px",
      maxHeight: "60px",
      margin: "8px",
    },
  },
  dragableItemButton: {
    width: "30px",
  },
  SortableItemContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "calc(100% - 90px)",
    wordBreak: "break-all",
  },
};
