import { getInitials } from "../../utils/task.utils";

interface AvatarProps {
  name: string;
}

export const Avatar = ({ name }: AvatarProps) => {
  return (
    <div
      className="w-6 h-6 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center"
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  );
};
