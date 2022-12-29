import React, {useState, useRef} from "react";
import {sortableContainer, sortableElement, sortableHandle} from "react-sortable-hoc";
import {useIntl} from "react-intl";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import {Box, Button, Dialog, IconButton, List, ListItem} from "@mui/material";
import {addTempFiles} from "../../../utils/FileUtils";
import {askStyles} from "../../layout/askStyles";
import CommonAlert from "../../layout/CommonAlert";

const FILE_MAX_SIZE = 10485760; // 10MB

export default function FileUpload({open, setOpen, fileList, setFileList, setDelFileList, uploadList, setUploadList}) {
  const {formatMessage} = useIntl();
  const fileRef = useRef(null);
  const [newFileList, setNewFileList] = useState([]);
  const [message, setMessage] = useState("");
  const [mOpen, setMOpen] = useState(false);

  const onAddFile = () => {
    fileRef.current.disabled = false;
    fileRef.current.click();
  };

  const handleDelete = item => {
    setFileList([...fileList.filter(({fileid}) => fileid != item.fileid)]);
    setNewFileList(prev => [...prev.filter(({fileid}) => fileid != item.fileid)]);
    setDelFileList(prev => [...prev, item.fileid]);
    // 게시글 쓰기에 ids 전달
    setUploadList([...uploadList.filter(fileid => fileid != item.fileid)]);
  };

  const getFileSize = size => {
    var i = -1;
    var byteUnits = [" kB", " MB", " GB", " TB", "PB", "EB", "ZB", "YB"];
    do {
      size /= 1024;
      i++;
    } while (size > 1024);
    return Math.max(size, 0.1).toFixed(1) + byteUnits[i];
  };

  const DragableItem = sortableHandle(() => (
    <Box sx={askStyles.dragableItemButton}>
      <MenuIcon />
    </Box>
  ));

  const SortableItem = sortableElement(data => {
    const value = data.value?.result || "/" + data.value?.filepath + "/" + data.value?.fileid;
    const filename = data.value?.file?.name || data.value?.filename;
    return (
      <ListItem sx={data.isFirst ? askStyles.SortableItemThumbnail : askStyles.sortableListItem}>
        <DragableItem />
        <Box sx={askStyles.SortableItemContent}>
          <Box component={"img"} src={value} alt={filename} />
          <Box sx={askStyles.w100per}>{filename}</Box>
        </Box>
        <Box>
          <IconButton
            onClick={() => {
              handleDelete(data.value);
            }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </ListItem>
    );
  });

  const SortableContainer = sortableContainer(({children}) => {
    return <List sx={askStyles.sortableList}>{children}</List>;
  });

  function arrayMove(array, from, to) {
    array = array.slice();
    array.splice(to < 0 ? array.length + to : to, 0, array.splice(from, 1)[0]);
    return array;
  }

  const onSortEnd = ({oldIndex, newIndex}) => {
    setFileList(arrayMove(fileList, oldIndex, newIndex));
  };

  const uploadConfirm = () => {
    setOpen(false);
  };
  const uploadCancel = () => {
    setFileList([]);
    setNewFileList([]);
    setUploadList([]);
    setOpen(false);
  };

  const messageFunc = msg => {
    setMessage(msg);
    setMOpen(true);
  };

  return (
    <Dialog
      sx={askStyles.fileWrapper}
      open={open}
      onClick={e => {
        if (e.target.innerHTML.includes("svg") || e.target.innerHTML.includes("path")) {
        } else {
          e.target && e.target.classList.contains("MuiBackdrop-root") ? setOpen(false) : "";
        }
      }}>
      <input
        type="file"
        accept="image/*"
        ref={fileRef}
        style={{display: "none"}}
        multiple
        onChange={async ({target}) => {
          const {files} = target;
          const list = [];
          if (fileList.length + files.length <= 5) {
            for (let i = 0; i < files.length; i++) {
              const reader = new FileReader();
              const ext = files[i].name.substring(files[i].name.lastIndexOf(".") + 1, files[i].name.length).toLowerCase();
              const extFormat = "jpg|jpeg|png|gif";
              if (files[i].size > FILE_MAX_SIZE) {
                const msg = `${files[i].name} 파일의 크기가 너무 큽니다`;
                messageFunc(msg);
              } else if (!ext.match(extFormat)) {
                //(`${ext}는 ${extFormat}에 포함되지 않습니다.`);
                messageFunc(`${extFormat} 이미지 포맷 파일만 업로드할 수 있습니다`);
              } else {
                reader.onload = async () => {
                  list.push({file: files[i], result: reader.result});
                  if (list.length == files.length) {
                    // 서버로 전송
                    let fd = new FormData();
                    fd.append("reftype", "UPLOAD");
                    for (let j = 0; j < list.length; j++) {
                      fd.append("file", list[j].file);
                    }
                    let sortno = 1;
                    await addTempFiles(fd, data => {
                      setNewFileList(prev => [...prev, ...data]);
                      for (let k = 0; k < list.length; k++) {
                        list[k].fileid = data[k].fileid;
                      }
                      setFileList(prev => [...prev, ...list]);
                      setUploadList(prev => [...prev, ...list.map(item => item.fileid)]);
                    });
                  }
                };
                reader.readAsDataURL(files[i]);
              }
            }
          } else {
            messageFunc("이미지는 5개 까지만 업로드 가능합니다");
          }
        }}
      />
      <Box sx={askStyles.fileButtonGroup}>
        <Button variant="contained" color="coolgray" onClick={onAddFile}>
          {formatMessage({id: "file.select"})}
        </Button>
        <Button variant="contained" onClick={() => uploadConfirm()}>
          {formatMessage({id: "file.upload"})}
        </Button>
        <Button variant="outlined" onClick={() => uploadCancel()}>
          {formatMessage({id: "file.cancel"})}
        </Button>
      </Box>
      <Box sx={askStyles.fileListArea}>
        <Box sx={askStyles.fileSortableArea}>
          <SortableContainer onSortEnd={onSortEnd} useDragHandle>
            {fileList.map((value, index) => {
              if (index == 0) {
                return <SortableItem key={`item-${value.fileid}`} index={index} value={value} isFirst={true} sort={index} />;
              } else {
                return <SortableItem key={`item-${value.fileid}`} index={index} value={value} sort={index} />;
              }
            })}
          </SortableContainer>
        </Box>
      </Box>
      <CommonAlert open={mOpen} setOpen={setMOpen} message={message} />
    </Dialog>
  );
}
