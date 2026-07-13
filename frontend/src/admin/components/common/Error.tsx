import {Box} from "@mui/material";

export default function Error() {
  return (
    <Box>
      에러 발생!
      {/* 에러 발생!!! {error.message} : {error.request.status} : {error.request.statusText} */}
    </Box>
  );
}
