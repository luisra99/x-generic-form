import { Dialog } from "@mui/material";
// import useModalState from "../../hooks/use-form-manager";

export const FormContainer = ({
  modalType,
  name,
  setIdFunction,
  children,
  visible,
  setVisible,
}: any) => {
  return modalType ? (
    <Dialog
      fullWidth={modalType === "fullWith"}
      maxWidth={modalType === "fullWith" ? false : modalType}
      open={visible}
      onClose={() => {
        setVisible?.(false);
        setIdFunction?.(null);
      }}
      scroll={"paper"}
    >
      {children}
    </Dialog>
  ) : (
    children
  );
};
