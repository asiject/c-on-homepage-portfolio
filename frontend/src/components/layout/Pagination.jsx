import React from "react";

import {Box, Button} from "@mui/material";

export default function Pagination({total, limit, page, setPage}) {
  const numberPages = Math.ceil(total / limit);
  return (
    <>
      <Box sx={{width: "100%", display: "flex", justifyContent: "space-around"}}>
        <Button color="main" sx={{fontSize: "18px", fontWeight: "700"}} onClick={() => setPage(page - 1)} disabled={page === 1}>
          &lt;
        </Button>
        {Array(numberPages)
          .fill()
          .map((_, index) => (
            <Button
              key={index + 1}
              sx={
                page == index + 1
                  ? {minWidth: "0", width: "44px", padding: "0", borderRadius: "50%", background: "#73D6A4 !important", color: "#FFF"}
                  : {minWidth: "0", width: "44px", padding: "0", borderRadius: "50%", color: "#999"}
              }
              onClick={() => {
                setPage(index + 1);
              }}
              aria-current={page === index + 1 ? "page" : null}>
              {index + 1}
            </Button>
          ))}
        <Button color="main" sx={{fontSize: "18px", fontWeight: "700"}} onClick={() => setPage(page + 1)} disabled={page === numberPages}>
          &gt;
        </Button>
      </Box>
    </>
  );
}
