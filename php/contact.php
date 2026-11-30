<?php
/**
 * contact.php
 * ------------------------------------------------------------
 * Traite le formulaire de contact (page 8 du portfolio) :
 * valide les champs puis envoie un email à l'adresse définie
 * ci-dessous via la fonction mail() de PHP.
 *
 * Configuration requise :
 *  - Sous EasyPHP, active/configure un serveur SMTP local
 *    (ex: EasyPHP DevServer + un relais SMTP comme Mailtrap,
 *    Gmail SMTP via un plugin, ou sendmail configuré).
 *  - Remplace RECEIVER_EMAIL par ton adresse.
 * ------------------------------------------------------------
 */

header("Content-Type: application/json; charset=utf-8");

const RECEIVER_EMAIL = "christguikahuie@gmail.com"; // <-- à modifier

function respond(bool $success, string $message): void {
    echo json_encode(["success" => $success, "message" => $message]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    respond(false, "Méthode non autorisée.");
}

$name    = trim($_POST["name"] ?? "");
$email   = filter_var(trim($_POST["email"] ?? ""), FILTER_VALIDATE_EMAIL);
$subject = trim($_POST["subject"] ?? "");
$message = trim($_POST["message"] ?? "");

if ($name === "" || $email === false || $subject === "" || $message === "") {
    if ($email === false) {
        respond(false, "Adresse email invalide.");
    }

    respond(false, "Merci de remplir tous les champs.");
}

// Nettoyage basique contre l'injection d'en-têtes email
$name    = str_replace(["\r", "\n"], "", $name);
$subject = str_replace(["\r", "\n"], "", $subject);

$mailSubject = "[Portfolio] " . $subject;
$mailBody =
    "Nouveau message depuis le portfolio\n\n" .
    "Nom : {$name}\n" .
    "Email : {$email}\n\n" .
    "Message :\n{$message}\n";

$headers = [
    "From: Portfolio <no-reply@" . ($_SERVER["HTTP_HOST"] ?? "localhost") . ">",
    "Reply-To: {$name} <{$email}>",
    "Content-Type: text/plain; charset=UTF-8",
];

$sent = @mail(RECEIVER_EMAIL, $mailSubject, $mailBody, implode("\r\n", $headers));

if ($sent) {
    respond(true, "Message envoyé avec succès.");
} else {
    respond(false, "L'envoi a échoué. Vérifie la configuration mail du serveur (EasyPHP / SMTP).");
}
