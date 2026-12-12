// Birthday: 7 December 2005 (month is 0-indexed in JS Dates)
export const BIRTHDAY = new Date(2005, 11, 7);

export function getAge(birthday = BIRTHDAY, today = new Date()) {
    let age = today.getFullYear() - birthday.getFullYear();
    const hadBirthdayThisYear =
        today.getMonth() > birthday.getMonth() ||
        (today.getMonth() === birthday.getMonth() && today.getDate() >= birthday.getDate());
    if (!hadBirthdayThisYear) age--;
    return age;
}
