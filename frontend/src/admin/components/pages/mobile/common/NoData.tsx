import { useIntl } from "react-intl"

interface NoDataProps {
  list?: unknown[] | null
}

export default function NoData({ list }: NoDataProps) {
  const { formatMessage } = useIntl()
  return (
    <>
      {(list == undefined || list?.length == 0) && (
        <div
          style={{
            width: "100%",
            height: "50vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {formatMessage({ id: "common.nodata" })}
        </div>
      )}
    </>
  )
  // 데이터가 없습니다
}
