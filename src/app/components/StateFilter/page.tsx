type Props = {
    selectedStatus: string;
    onStatusChange: (status: string) => void;
};

const statusess = ["Dead", "Alive", "unknown"];

const StateFilter = ({ selectedStatus, onStatusChange }: Props) => {
    const handleClick = (status: string) => {
        onStatusChange(selectedStatus === status ? "" : status);
    };

    return (
        <div className="mainfcont2">
            {statusess.map((status) => (
                <div key={status} onClick={() => handleClick(status)}>
                    <p>{status}</p>
                </div>
            ))}
        </div>
    );
};

export default StateFilter;
