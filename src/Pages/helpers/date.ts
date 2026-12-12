
export function calculateAge(birthDate: string) {
  const today = new Date();
  const birth = new Date(birthDate);

  let age = today.getFullYear() - birth.getFullYear();

  const hasBirthdayPassed =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() &&
      today.getDate() >= birth.getDate());

  if (!hasBirthdayPassed) {
    age--;
  }

  return age;
}

export const timeAgo = (date: string) => {
    const seconds = Math.floor(
      (Date.now() - new Date(date).getTime()) / 1000
    );

    if (seconds < 60) {
      return "Just now";
    }

    if (seconds < 3600) {
      return Math.floor(seconds / 60) + "m ago";
    }

    if (seconds < 86400) {
      return Math.floor(seconds / 3600) + "h ago";
    }

    return Math.floor(seconds / 86400) + "d ago";
  };

