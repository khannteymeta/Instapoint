import { useSortable } from "@dnd-kit/sortable";
import { FileWithPreview } from "./types";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import { Eye, X } from "lucide-react";
import { CSS } from "@dnd-kit/utilities";
import { forwardRef, useState } from "react";

interface ItemProps {
  file: FileWithPreview;
  onRemoveClick: () => void;
}

export const BasedItem = forwardRef<HTMLDivElement, ItemProps>((props, ref) => {
  const { file, onRemoveClick, ...rest } = props;
  const [open, setOpen] = useState(false);
  return (
    <div
      {...rest}
      className="relative group cursor-move"
      title={file.file?.name}
      ref={ref}
    >
      <img
        src={file.preview}
        alt={file.file?.name}
        className="w-16 h-16 object-contain rounded-md"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button
              className="p-1 bg-white text-gray-800 rounded-full hover:bg-gray-200 transition-colors mx-1"
              aria-label="Preview image"
              type="button"
              onClick={() => {
                setOpen(true);
              }}
            >
              <Eye className="w-4 h-4" />
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-xl">
            <p className="text-sm font-semibold mb-2">{file.file?.name}</p>
            <img
              src={file.preview}
              alt={file.file?.name}
              className="w-full max-h-96 object-contain rounded-md"
            />
          </DialogContent>
        </Dialog>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemoveClick();
          }}
          className="p-1 bg-white text-gray-800 rounded-full hover:bg-gray-200 transition-colors mx-1"
          aria-label="Remove file"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
});

const Item = (props: ItemProps) => {
  const { file } = props;
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: file.id! });

  // const style = {
  //   transform: CSS.Transform.toString(transform),
  //   transition,
  // };

  return (
    <BasedItem
      // style={style}
      ref={setNodeRef}
      {...props}
      {...attributes}
      {...listeners}
    ></BasedItem>
  );
};

export default Item;
