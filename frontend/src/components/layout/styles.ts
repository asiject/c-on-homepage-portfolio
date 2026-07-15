import type { SxProps, Theme } from "@mui/material"

type ResponsiveSx = SxProps<Theme>

export const layoutStyles = {
  header: {
    width: { xs: "calc(100vw - 40px)", md: "calc(100vw - 64px)" },
    height: { xs: "28px", md: "36px" },
    px: { xs: "20px", md: "44px" },
    py: { xs: "16px", md: "12px" },
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    bgcolor: "#FFF",
    position: "sticky",
    top: 0,
    zIndex: 500,
  } satisfies ResponsiveSx,

  menubar: {
    display: { xs: "none", md: "flex" },
    cursor: "pointer",
    p: 0,
    height: "36px",
    "& button": { color: "#000", width: "120px", textTransform: "none" },
    "& button:hover": { bgcolor: "#FFF" },
    "& .now, & .now:hover": {
      textDecoration: "underline 3px",
      textUnderlineOffset: "3px",
      fontWeight: "bolder",
    },
    "& .qna": { width: "80px" },
  } satisfies ResponsiveSx,

  lnbButton: {
    display: { xs: "flex", md: "none" },
    minWidth: 0,
    p: 0,
  } satisfies ResponsiveSx,

  container: { width: "100%", m: "0 auto" } satisfies ResponsiveSx,
  containerMax1000: { maxWidth: "1000px", m: "0 auto" } satisfies ResponsiveSx,
  containerMax800: { maxWidth: "800px", m: "0 auto" } satisfies ResponsiveSx,

  alertBox: {
    mt: "33vh",
    mx: "auto",
    width: "240px",
    bgcolor: "#FFF",
    textAlign: "center",
    borderRadius: "16px",
  } satisfies ResponsiveSx,

  alertHeader: {
    "& > div": {
      display: "flex",
      alignItems: "center",
      color: "#FFF",
      borderTopLeftRadius: "16px",
      borderTopRightRadius: "16px",
      fontWeight: "bold",
      p: "12px 16px",
      "& svg": { mr: "12px" },
    },
  } satisfies ResponsiveSx,

  alertMessage: { p: "16px 16px 8px", textAlign: "left" } satisfies ResponsiveSx,
  alertContent: { p: "8px 16px 16px", textAlign: "right" } satisfies ResponsiveSx,

  bottomBox: {
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: "center",
    alignItems: "center",
    textAlign: { xs: "center", sm: "left" },
    fontFamily: "NanumSquareRound",
    fontWeight: 300,
    bgcolor: "rgba(241, 243, 248, 0.6)",
    color: "#5A687B",
    py: { xs: "60px", md: "90px" },
    px: { xs: 2, md: 0 },
  } satisfies ResponsiveSx,

  bottomLogo: { mr: { xs: 0, sm: "20px" }, mb: { xs: "40px", sm: 0 } } satisfies ResponsiveSx,

  copyright: {
    color: "#1A1A1A",
    fontSize: { xs: "14px", md: "12px" },
    lineHeight: { xs: "30px", md: "20px" },
    // 모바일: 가운데 / 데스크톱: 프로덕션과 동일 margin
    margin: { xs: "0 auto", md: "0px 80px 0px 60px" },
  } satisfies ResponsiveSx,

  serviceGuideLink: {
    "& a": { color: "#1A1A1A", textDecoration: "underline" },
  } satisfies ResponsiveSx,

  localeMenu: {
    "& li": { bgcolor: "#FFF" },
    "& li:hover": { bgcolor: "#CCC" },
  } satisfies ResponsiveSx,
}

export const homeStyles = {
  homeOpening: {
    width: "100%",
    // 모바일: 뷰포트 높이 고정 / 데스크톱: 콘텐츠 높이에 맞춤 (프로덕션과 동일)
    height: { xs: "100vh", md: "auto" },
    background: {
      xs: "url('/img/top_background_m.webp') no-repeat top center",
      md: "url('/img/top_background.webp') no-repeat top center",
    },
    backgroundSize: { xs: "100% 100%", md: "cover" },
  } satisfies ResponsiveSx,

  homeContent: {
    width: { xs: "75%", md: "100%" },
    // 모바일은 상단만 패딩 (하단 패딩으로 버튼이 밀리지 않게)
    pt: { xs: "160px", md: "100px" },
    pb: { xs: 0, md: "100px" },
    mx: "auto",
    display: { xs: "block", md: "flex" },
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    "& > div": { textAlign: "center" },
  } satisfies ResponsiveSx,

  homeLogo: {
    width: "100%",
    mx: "auto",
    "& img": {
      width: { xs: "100%", md: "auto" },
      height: "auto",
      maxWidth: "100%",
      display: "inline-block",
    },
  } satisfies ResponsiveSx,

  homeTitle: {
    color: "#fff",
    fontFamily: "NanumSquareRound",
    fontSize: { xs: "18px", md: "22px" },
    fontWeight: { xs: 500, md: 300 },
    mt: { xs: "10px", md: "40px" },
    mb: { xs: "110px", md: "20px" },
  } satisfies ResponsiveSx,

  homeDownloadButton: {
    "& button": {
      fontSize: "18px",
      fontFamily: "NanumSquareRound",
      fontWeight: { xs: 700, md: 500 },
      px: "36px",
      pt: { xs: "10px", md: "8px" },
      pb: { xs: "6px", md: "8px" },
      borderRadius: "18px !important",
      color: { md: "#333" },
      bgcolor: { md: "#FFF" },
      boxShadow: "none",
      textTransform: "none",
      "&:hover": { color: "#FFF", bgcolor: "#73D6A4", boxShadow: "none" },
    },
  } satisfies ResponsiveSx,

  contentBoxOdd: {
    width: "100%",
    py: { xs: "25vh", md: "120px" },
    pt: { xs: "25vh", md: "120px" },
    textAlign: "center",
    bgcolor: "#FFF",
  } satisfies ResponsiveSx,

  contentBoxEven: {
    width: "100%",
    py: { xs: "25vh", md: "120px" },
    pt: { xs: "25vh", md: "120px" },
    textAlign: "center",
    bgcolor: "rgba(241, 243, 248, 0.6)",
  } satisfies ResponsiveSx,

  contentBoxCharacter: {
    width: "100%",
    pt: { xs: "25vh", md: "calc(25vh - 60px)" },
    textAlign: "center",
    mx: "auto",
    bgcolor: "#FFF",
  } satisfies ResponsiveSx,

  contentBoxSquare: {
    width: "100%",
    py: { xs: "25vh", md: "120px" },
    textAlign: "center",
    bgcolor: "rgba(241, 243, 248, 0.6)",
  } satisfies ResponsiveSx,

  contentTitle: {
    width: { xs: "25%", md: "fit-content" },
    maxWidth: "90%",
    mx: "auto",
    mb: { xs: "40px", md: "30px" },
    bgcolor: "#73D6A4",
    color: "#fff",
    px: { xs: "19px", md: "36px" },
    pt: { xs: "16px", md: "18px" },
    pb: { xs: "16px", md: "14px" },
    fontSize: { xs: "20px", md: "19px" },
    fontWeight: { xs: 500, md: 800 },
    borderRadius: { xs: "24px", md: "18px" },
    fontFamily: "NanumSquareRound",
  } satisfies ResponsiveSx,

  contentDescription: {
    fontSize: { xs: "20px", md: "32px" },
    lineHeight: { xs: "1.5em", md: 1.2 },
    fontWeight: { xs: 400, md: 300 },
    mb: { xs: "40px", md: "60px" },
    fontFamily: "NanumSquareRound",
    color: "#5A687B",
    "& span": { color: "#33B071", fontWeight: { xs: 500, md: 700 } },
    "& > div": { mb: "10px" },
  } satisfies ResponsiveSx,

  contentSingle: {
    width: "100%",
    mx: "auto",
    pb: { xs: 0, md: "120px" },
    mb: { xs: "40px", md: 0 },
    textAlign: "center",
  } satisfies ResponsiveSx,

  contentSingleCharacter: {
    width: { xs: "100%", md: "80%" },
    mx: "auto",
    "& img": {
      width: { xs: "135% !important", md: "100% !important" },
      maxWidth: "1148px",
      position: "relative",
      bottom: "-4px",
      left: { xs: "47%", md: "auto" },
      transform: { xs: "translateX(-50%)", md: "none" },
      mx: "auto",
    },
  } satisfies ResponsiveSx,

  playerBox: {
    width: { xs: "100%", md: "60%" },
    minWidth: { md: "600px" },
    mx: "auto",
    textAlign: "center",
    position: "relative",
    "& video": { borderRadius: "20px" },
    "& > div": { p: "0 !important", mx: "auto" },
  } satisfies ResponsiveSx,

  squareContentBallBox: {
    width: { xs: "100%", md: "60%" },
    minWidth: { md: "600px" },
    display: "flex",
    mx: "auto",
    mb: "30px",
    justifyContent: { xs: "center", md: "space-between" },
    gap: { xs: "7%", md: 0 },
    "& > div": { width: "80px", height: "80px" },
    "& > div > div": {
      width: "40px",
      borderRadius: "50%",
      p: "30px 20px",
      fontSize: "20px",
      color: "#FFF",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textAlign: "center",
      bgcolor: "rgba(0,0,0,0.4)",
    },
    "& .circle1": { background: "url('/img/circle1.webp') center/cover no-repeat" },
    "& .circle2": { background: "url('/img/circle2.webp') center/cover no-repeat" },
    "& .circle3": { background: "url('/img/circle3.webp') center/cover no-repeat" },
    "& .circle4": { background: "url('/img/circle4.webp') center/cover no-repeat" },
    "& .circle5": { background: "url('/img/circle5.webp') center/cover no-repeat" },
    "& .circle6": {
      background: "url('/img/circle6.webp') center/cover no-repeat",
      "& > div": { width: "48px !important", p: "30px 16px !important" },
    },
  } satisfies ResponsiveSx,

  communitySlider: {
    "& .slick-slide img": {
      aspectRatio: "16/9",
      maxWidth: { xs: "100%", md: "890px" },
      maxHeight: { xs: "250px", md: "500px" },
      mx: "auto",
    },
    "& .slick-arrow": {
      zIndex: 100,
      borderRadius: "50%",
      bgcolor: "#FFF",
    },
    "& .slick-list": { maxWidth: "890px", mx: "auto" },
  } satisfies ResponsiveSx,

  sarangbangSlider: {
    "& .slick-slide img": {
      aspectRatio: "1/1",
      maxWidth: { xs: "100%", md: "600px" },
      maxHeight: { xs: "250px", md: "600px" },
      borderRadius: "20px",
      mx: "auto",
    },
    "& .slick-slide > div": { mx: { xs: "10px", md: "40px" } },
    "& .slick-list": { width: { md: "calc(100% / 3)" }, mx: "auto" },
    "& .slick-arrow": { zIndex: 100, borderRadius: "50%", bgcolor: "#FFF" },
  } satisfies ResponsiveSx,

  sponsorBox: { py: "60px" } satisfies ResponsiveSx,

  sponsorTitle: {
    width: "100%",
    color: "#73D6A4",
    fontSize: { xs: "20px", md: "28px" },
    fontWeight: { xs: 500, md: 900 },
    textAlign: "center",
    mb: { xs: "40px", md: "30px" },
  } satisfies ResponsiveSx,

  sponsorList: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    gap: { xs: "10px", md: 0 },
    justifyContent: "center",
    alignItems: "center",
  } satisfies ResponsiveSx,

  downloadBox: {
    py: "150px",
    "& > ul": {
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      justifyContent: "center",
      gap: { xs: 0, md: "156px" },
      width: { xs: "150px", md: "100px" },
      mx: "auto",
      "& li": {
        width: "100%",
        my: "8px",
        display: "flex",
        justifyContent: "space-between",
        color: "#5A687B",
        fontSize: "20px",
        fontFamily: "NanumSquareRound",
        fontWeight: 300,
        "& img": { width: "100%", maxWidth: "100px", mx: "auto" },
      },
      "& li > ul": { display: "flex", flexDirection: "column" },
      "& li.between": { mb: "52px" },
    },
  } satisfies ResponsiveSx,
}

export const noticeStyles = {
  noticeBox: { width: "100%", textAlign: "center", display: "flex", flexDirection: "column" } satisfies ResponsiveSx,
  contentBox: { width: "calc(100% - 48px)", px: "24px", pb: "40px" } satisfies ResponsiveSx,
  noticeHeader: {
    width: "100%",
    pt: "40px",
    fontSize: { xs: "24px", md: "28px" },
    fontFamily: "NanumSquareRound",
    fontWeight: 800,
    textAlign: "center",
    color: "#333",
    my: { xs: "40px", md: "60px" },
  } satisfies ResponsiveSx,
  noticeTitle: {
    width: "100%",
    py: "20px",
    fontSize: { xs: "18px", md: "22px" },
    fontFamily: "NanumSquareRound",
    fontWeight: 500,
    textAlign: "center",
    color: "#333",
    bgcolor: "#E9F9F1",
    borderBottom: "2px solid #1A1A1A",
  } satisfies ResponsiveSx,
  noticeWritingInfo: {
    textAlign: "right",
    py: "10px",
    color: "#AAA",
    fontSize: "14px",
    "& span": { mx: "8px" },
  } satisfies ResponsiveSx,
  noticeContent: {
    width: "calc(100% - 32px)",
    p: "40px 20px",
    color: "#000",
    borderBottom: "2px solid #CCC",
  } satisfies ResponsiveSx,
  listBox: {
    width: "100%",
    mx: "auto",
    mb: "100px",
    textAlign: "center",
    bgcolor: "#FFF",
    "& > div": {
      width: "calc(100% - 80px)",
      fontSize: "16px",
      p: "24px 40px 20px",
      display: "flex",
      justifyContent: "space-between",
      textAlign: "center",
    },
  } satisfies ResponsiveSx,
  listHeader: { bgcolor: "#E9F9F1", borderRadius: "24px" } satisfies ResponsiveSx,
  listItem: {
    borderBottom: "1px solid #1A1A1A",
    cursor: "pointer",
    "& > div": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    "& .title": { textAlign: "left" },
    "& .date": { fontSize: "12px", color: "#808080" },
  } satisfies ResponsiveSx,
  listNumber: { width: "5%", display: { xs: "none", sm: "block" } } satisfies ResponsiveSx,
  listCategory: { width: { xs: "20%", sm: "10%" } } satisfies ResponsiveSx,
  listTitle: { width: { xs: "55%", sm: "65%" }, px: "5%" } satisfies ResponsiveSx,
  listDate: { width: { xs: "25%", sm: "10%" } } satisfies ResponsiveSx,
  pagingBox: { maxWidth: "450px", textAlign: "center", mx: "auto", my: "20px" } satisfies ResponsiveSx,
  searchBox: {
    mx: "auto",
    "& > div": {
      width: "100%",
      maxWidth: { xs: "90vw", md: "50vw" },
      p: "2px 10px",
      display: "flex",
      alignItems: "center",
      borderRadius: "20px",
      border: "1px solid #ccc",
      boxShadow: "none",
      mx: "auto",
    },
  } satisfies ResponsiveSx,
  hidden: { display: "none" } satisfies ResponsiveSx,
}

export const askStyles = {
  contentHeader: {
    fontSize: { xs: "24px", md: "28px" },
    fontFamily: "NanumSquareRound",
    fontWeight: 800,
    textAlign: "center",
    mb: "80px",
    color: "#333",
  } satisfies ResponsiveSx,
  faqBox: {
    py: "100px",
    color: "#1A1A1A",
    "& .MuiPaper-root": { m: 0, boxShadow: "none" },
  } satisfies ResponsiveSx,
  askListBox: {
    width: "100%",
    "& .MuiAccordionSummary-root": { borderBottom: "1px solid #CCC" },
    "& .MuiAccordionSummary-root.Mui-expanded": { borderBottom: "3px solid #666" },
  } satisfies ResponsiveSx,
  faqHeader: { fontSize: "16px", fontWeight: "bold", p: "20px 30px", color: "#333" } satisfies ResponsiveSx,
  faqContent: { fontSize: "16px", p: "20px 30px", textAlign: "left", color: "#5A687B" } satisfies ResponsiveSx,
  askBox: {
    py: "100px",
    pb: "200px",
    "& input": { height: "24px", p: "2px 12px", borderRadius: "12px" },
    "& div.email": { display: "flex", alignItems: "center", "& span": { mx: "6px", fontSize: "24px" } },
    "& .MuiInputBase-root": { borderRadius: "12px !important" },
    "& fieldset": { top: 0, "& legend": { display: "none" } },
  } satisfies ResponsiveSx,
  askContentBox: { px: "30px", "& div": { width: "100%", textAlign: "left" } } satisfies ResponsiveSx,
  askContentHeader: {
    width: "100%",
    textAlign: "left",
    mb: "14px",
    "& span": { color: "#F8938E" },
  } satisfies ResponsiveSx,
  askInputBox: { mb: "30px" } satisfies ResponsiveSx,
  askTextBox: { mb: "30px", "& .MuiInputBase-root": { p: "14px" } } satisfies ResponsiveSx,
  askSelectBox: { mb: "30px", "& div": { height: "28px" } } satisfies ResponsiveSx,
  askFileBox: {
    width: "100%",
    display: "flex",
    "& > div": {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "#B3B3B3",
      p: "8px 12px 9px",
      border: "1px solid rgba(0,0,0,0.23)",
      borderRadius: "12px",
    },
    "& button": {
      borderRadius: "6px",
      color: "#E6E6E6",
      fontFamily: "NanumSquareRound",
      bgcolor: "#808080",
      fontSize: "14px",
    },
  } satisfies ResponsiveSx,
  askButton: {
    mt: "20px",
    textAlign: "center !important",
    "& button": {
      fontSize: "18px",
      fontFamily: "NanumSquareRound",
      fontWeight: 500,
      px: "36px",
      py: "8px",
      borderRadius: "18px !important",
      border: "2px solid #73D6A4 !important",
      boxShadow: "none",
    },
  } satisfies ResponsiveSx,
  pagingBox: { maxWidth: "450px", textAlign: "center", mx: "auto", my: "20px" } satisfies ResponsiveSx,
  fileWrapper: {
    "& .MuiDialog-paper": { width: { xs: "95vw", md: "600px" }, maxHeight: "80vh" },
  } satisfies ResponsiveSx,
  fileButtonGroup: {
    display: "flex",
    width: "100%",
    my: "8px",
    justifyContent: "space-between",
    gap: 1,
    "& button": { flex: 1 },
  } satisfies ResponsiveSx,
  fileListItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: "1px solid #ccc",
    py: 1,
    "& img": { maxWidth: 60, maxHeight: 60, mr: 1 },
  } satisfies ResponsiveSx,
}

export const lnbStyles = {
  lnb: {
    "& .MuiDialog-container": {
      width: "calc(100% - 50px)",
      height: "calc(100vh - 16px)",
      position: "absolute !important",
      top: 0,
      left: "50%",
      transform: "translateX(-50%)",
      p: "16px 25px",
      bgcolor: "white",
      alignItems: "unset",
    },
    "& .MuiPaper-root": { width: "100%", boxShadow: "none !important", bgcolor: "transparent !important" },
  } satisfies ResponsiveSx,
  closeBtn: { color: "#000", display: "flex", justifyContent: "flex-end", mb: "24px" } satisfies ResponsiveSx,
  lnbList: {
    "& button": {
      fontFamily: "NanumSquareRound",
      color: "#000",
      mb: "12px",
      width: "100%",
      fontSize: "16px",
      fontWeight: 300,
      justifyContent: "flex-start",
      textTransform: "none",
    },
    "& .now": {
      textDecoration: "underline 2px",
      textUnderlineOffset: "4px",
      fontWeight: 600,
    },
  } satisfies ResponsiveSx,
}
