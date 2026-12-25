// Panelin veriyi nereden alacağını buradan ayarlarsın.
// Boş bırakırsan: ESP32'ye doğrudan bağlıysa "/api/durum", değilse örnek veri gösterilir.
// Bulut (Firebase) kurulunca buraya veri adresini yazacağız, örneğin:
//   veriAdresi: "https://PROJE-ADI-default-rtdb.europe-west1.firebasedatabase.app/durum.json"
window.KEDISU = {
  veriAdresi: "https://kedi-su-default-rtdb.europe-west1.firebasedatabase.app/durum.json"
};
