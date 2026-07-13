import { Box, Button } from "@mui/material"

interface PaginationProps {
  total: number
  limit: number
  page: number
  onPageChange: (page: number) => void
}

const Pagination = ({ total, limit, page, onPageChange }: PaginationProps) => {
  const totalPages = Math.ceil(total / limit)
  if (totalPages <= 0) return null

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "space-around" }}>
      <Button color="main" sx={{ fontSize: "18px", fontWeight: 700 }} onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        &lt;
      </Button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
        <Button
          key={pageNum}
          sx={
            page === pageNum
              ? { minWidth: 0, width: 44, p: 0, borderRadius: "50%", bgcolor: "#73D6A4 !important", color: "#FFF" }
              : { minWidth: 0, width: 44, p: 0, borderRadius: "50%", color: "#999" }
          }
          onClick={() => onPageChange(pageNum)}
          aria-current={page === pageNum ? "page" : undefined}
        >
          {pageNum}
        </Button>
      ))}
      <Button color="main" sx={{ fontSize: "18px", fontWeight: 700 }} onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>
        &gt;
      </Button>
    </Box>
  )
}

export default Pagination
