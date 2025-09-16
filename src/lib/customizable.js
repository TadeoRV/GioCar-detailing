import { Car, Wrench, PaintBucket, Eye, Hammer, Palette } from 'lucide-react';

const data = {
    name: "GioCar Detailing",
    address: "1 de agosto 5826, Villa Coronel José María Zapiola",
    province: "Buenos Aires",
    phone: "+54 9 11 6869-5834",
    placeid: "ChIJ1RBdSd65vJURvXifD5PRuWw", // Example Place ID
    schedule: {
        lav: "9:00 - 18:30",
        sab: "9:00 - 18:30",
        dom: ""
    },

    wspPhone: 5491168695834,
    email: "info@giocardetailing.com",
    instagram: "giocardetailing",
    facebook: "",
    tiktok: "",
    youtube: "",
    mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.9140349483946!2d-58.5784694!3d-34.5557319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb9de495d10d5%3A0x6cb9d1930f9f78bd!2sGioCar%20Detailing!5e0!3m2!1ses!2sar!4v1758051488007!5m2!1ses!2sar"
}




export const services = [
    {
        title: 'Tratamientos Sonax Certificado',
        description: 'Productos profesionales Sonax para el cuidado integral de tu vehículo con certificación oficial.',
        price: 'Consultar',
        features: ['Productos certificados Sonax', 'Tratamientos profesionales', 'Garantía de calidad', 'Resultados duraderos'],
        icon: Car
    },
    {
        title: 'Limpieza de Interior',
        description: 'Limpieza profunda y detallada del interior de tu vehículo, tapizados, cueros y plásticos.',
        price: 'Desde $12.000',
        features: ['Aspirado completo', 'Limpieza de tapizados', 'Acondicionamiento de cueros', 'Desinfección'],
        icon: Wrench
    },
    {
        title: 'Service de Pintura/Pulidos',
        description: 'Corrección de pintura profesional para eliminar rayones y devolver el brillo original.',
        price: 'Desde $25.000',
        features: ['Pulido profesional', 'Corrección de defectos', 'Eliminación de rayones', 'Restauración del brillo'],
        icon: PaintBucket
    },
    {
        title: 'Restauración de Ópticas',
        description: 'Recuperá la transparencia y claridad de las ópticas de tu auto para mayor seguridad.',
        price: 'Desde $8.000',
        features: ['Lijado progresivo', 'Pulido especializado', 'Protección UV', 'Mayor visibilidad'],
        icon: Eye
    },
    {
        title: 'Sacabollos',
        description: 'Reparación de abolladuras sin pintura, manteniendo el acabado original de fábrica.',
        price: 'Desde $5.000',
        features: ['Sin pintura', 'Técnica PDR', 'Mantiene valor original', 'Reparación invisible'],
        icon: Hammer
    },
    {
        title: 'Ploteos',
        description: 'Personalización y protección de tu vehículo con ploteos de alta calidad y diseños únicos.',
        price: 'Consultar',
        features: ['Diseños personalizados', 'Materiales premium', 'Protección de pintura', 'Acabado profesional'],
        icon: Palette
    }
];



export const reviews = [
    {
        author_name: 'Rodrigo Alonso',
        rating: 5,
        relative_time_description: 'hace 2 años',
        text: 'Excelente atención, muy atento y detallista con el trabajo. Sumamente recomendable.'
    },
    {
        author_name: 'Eber Drums',
        rating: 5,
        relative_time_description: 'hace 2 meses',
        text: 'Excelente Atención y Servicio, precios razonables, prolijo y responsable, gracias Gio por todo, volveremos 👍🏼…'
    },
    {
        author_name: 'Esteban Selaro',
        rating: 5,
        relative_time_description: 'hace 6 meses',
        text: 'Excelente. Me dió turno un feriado a la mañana y al toque hizo el trabajo. Quedó todo perfecto. Altamente recomendable y seguramente voy a volver a hacer otras cosas.'
    }
];



export default data;
