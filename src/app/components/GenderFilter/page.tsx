type Props = {
    selectedGender: string;
    onGenderChange: (gender: string) => void;
};

const genders = ["Female", "Male", "Genderless", "unknown"];

const GenderFilter = ({ selectedGender, onGenderChange }: Props) => {
    const handleClick = (gender: string) => {
        onGenderChange(selectedGender === gender ? "" : gender);
    };

    return (
        <div className="mainfcont">
            {genders.map((gender) => (
                <div key={gender} onClick={() => handleClick(gender)}>
                    <p>{gender}</p>
                </div>
            ))}
        </div>
    );
};

export default GenderFilter;
