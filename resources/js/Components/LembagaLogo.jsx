export default function LembagaLogo(props) {
    return (
        <img
            {...props}
            src="/images/logo-lembaga.png"
            alt="Logo Lembaga"
            className={`object-contain ${props.className || "h-16 w-auto"}`}
        />
    );
}
