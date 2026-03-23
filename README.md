## Desenvolvedores

Lucas de Hollanda | Tech Lead
LinkedIn: https://www.linkedin.com/in/lucas-de-hollanda-a41294342/
GitHub: **@hollanda04**

Thiago Inácio
LinkedIn: https://www.linkedin.com/in/thiago-in%C3%A1cio-60504b35b/
GitHub: **@AnataWom**

César Augusto
LinkedIn: www.linkedin.com/in/césar-augusto-de-araújo-gadêlha-87628635b
LinkedIn: **@CComCess**

## Uso do Docker no Projeto

Este projeto agora inclui um container Docker para facilitar o ambiente de desenvolvimento e execução da aplicação Flask.

### Instalação do Docker

Se você ainda não tem o Docker instalado na sua máquina, siga os passos abaixo conforme seu sistema operacional:

- **Windows:**  
  Baixe e instale o Docker Desktop em:  
  https://www.docker.com/products/docker-desktop  
  Após a instalação, reinicie o computador e certifique-se que o Docker está rodando.

  > **Importante para usuários Windows:**  
  > Para rodar o Docker no Windows usando o WSL 2, é necessário que seu WSL esteja atualizado.  
  > Para atualizar o WSL, abra o PowerShell como administrador e execute:  
  > ```powershell
  > wsl --update
  > ```  
  > Depois, reinicie o computador.  
  > Se ainda não instalou o WSL 2, siga as instruções oficiais:  
  > https://learn.microsoft.com/pt-br/windows/wsl/install

- **Mac:**  
  Baixe e instale o Docker Desktop para Mac em:  
  https://www.docker.com/products/docker-desktop  
  Após a instalação, abra o Docker e aguarde até que ele esteja ativo.

- **Linux (Ubuntu/Debian):**  
  Execute os comandos no terminal:  
  ```bash
  sudo apt update
  sudo apt install docker.io
  sudo systemctl start docker
  sudo systemctl enable docker

### Repositório da Imagem Docker

A imagem Docker está disponível no repositório:  
`https://hub.docker.com/repository/docker/hollanda04/ambiente-nefrontec/general`  

### Como rodar o container

Para executar o container localmente, use o comando:

```bash
docker run -p 5000:5000 ambiente-nefrontec
