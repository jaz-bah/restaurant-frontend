import Icon from "../icons/Icon";

interface Props {
  isOpen: boolean;
  modalType: "product" | "category";
  onClose: () => void;
  children: React.ReactNode;
}
export default function FormModal({ isOpen, modalType, onClose, children }: Props) {
  return (
    <div className={`from_modal_wrapper ${isOpen ? "active" : ""}`} onClick={onClose}>
      <div className="inner_content" onClick={(e) => e.stopPropagation()}>
        <div className="heading_box">
          <h2 className="title">Add {modalType}</h2>
          <div className="close_btn" onClick={onClose}>
            <Icon name="close" />
          </div>
        </div>

        <div className="from_wrapper">{children}</div>
      </div>
    </div>
  );
}
