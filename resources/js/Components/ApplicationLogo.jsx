export default function ApplicationLogo(props) {
    return (
        <img
            {...props}
            src="/images/logo-madrasah.png"
            alt="Logo Madrasah"
            className={`object-contain ${props.className || "h-16 w-auto"}`}
        />
    );
}
