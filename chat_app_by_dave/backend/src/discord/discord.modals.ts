import { Injectable } from '@nestjs/common';
import { Context, Modal } from 'necord';
import type { ModalContext } from 'necord'; // ✅ Fixed: import type

@Injectable()
export class DiscordModals {
  @Modal('pizza')
  public onModal(@Context() [interaction]: ModalContext) { // ✅ Now works
    return interaction.reply({
      content: `🍕 Your fav pizza: **${interaction.fields.getTextInputValue('pizza')}**`,
      ephemeral: true,
    });
  }
}







// import { Injectable } from '@nestjs/common';
// import { Context, Modal, ModalContext } from 'necord';

// @Injectable()
// export class AppModals {
//   @Modal('pizza')
//   public onModal(@Context() [interaction]: ModalContext) {
//     return interaction.reply({
//       content: `Your fav pizza : ${interaction.fields.getTextInputValue('pizza')}`
//     });
//   }
// }
