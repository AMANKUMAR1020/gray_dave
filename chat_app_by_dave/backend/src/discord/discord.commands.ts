import { Injectable, UseInterceptors } from '@nestjs/common';
import {
  Context,
  TextCommand,
  Arguments,
  SlashCommand,
  Options,
  UserCommand,
  TargetUser,
  MessageCommand,
  TargetMessage,
  Button,
  SelectedStrings,
  StringSelect,
  Modal,
} from 'necord';

import type {
  ButtonContext,
  MessageCommandContext,
  ModalContext,
  SlashCommandContext,
  StringSelectContext,
  TextCommandContext,
  UserCommandContext,
} from 'necord';

import { TextDto } from '../dto/text.dto';
import { CatDto } from '../dto/cat.dto';
import { CatsAutocompleteInterceptor } from './cats-autocomplete.interceptor';

import { Message, User, EmbedBuilder } from 'discord.js';

@Injectable()
export class AppCommands {

  /* ----------------------------------------------------
   * 1. PREFIX COMMAND → !ping
   * ---------------------------------------------------- */
  @TextCommand({
    name: 'ping',
    description: 'Responds with pong!',
  })
  public onTextPing(
    @Context() [message]: TextCommandContext,
    @Arguments() _args: string[],
  ) {
    return message.reply('pong!');
  }

  /* ----------------------------------------------------
   * 2. SLASH COMMAND → /ping
   * ---------------------------------------------------- */
  @SlashCommand({
    name: 'ping',
    description: 'Responds with pong!',
  })
  public async onSlashPing(
    @Context() [interaction]: SlashCommandContext,
  ) {
    return interaction.reply({ content: 'Pong!' });
  }

  /* ----------------------------------------------------
   * 3. SLASH COMMAND → /length
   * ---------------------------------------------------- */
  @SlashCommand({
    name: 'length',
    description: 'Calculate the length of your text',
  })
  public async onLength(
    @Context() [interaction]: SlashCommandContext,
    @Options() { text }: TextDto,
  ) {
    return interaction.reply({
      content: `The length of your text is: **${text.length}**`,
      ephemeral: true,
    });
  }

  /* ----------------------------------------------------
   * 4. SLASH COMMAND → /cat (autocomplete)
   * ---------------------------------------------------- */
  @UseInterceptors(CatsAutocompleteInterceptor)
  @SlashCommand({
    name: 'cat',
    description: 'Retrieve information about a specific cat breed',
  })
  public async onCatSearch(
    @Context() [interaction]: SlashCommandContext,
    @Options() { cat }: CatDto,
  ) {
    return interaction.reply({
      content: `I found information on the **${cat}** cat breed 🐱`,
      ephemeral: true,
    });
  }

  /* ----------------------------------------------------
   * 5. USER CONTEXT MENU → Get avatar
   * ---------------------------------------------------- */
  @UserCommand({ name: 'Get avatar' })
  public async getUserAvatar(
    @Context() [interaction]: UserCommandContext,
    @TargetUser() user: User,
  ) {
    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setTitle(`Avatar of ${user.username}`)
          .setImage(user.displayAvatarURL({ size: 4096 })),
      ],
    });
  }

  /* ----------------------------------------------------
   * 6. MESSAGE CONTEXT MENU → Copy Message
   * ---------------------------------------------------- */
  @MessageCommand({ name: 'Copy Message' })
  public async copyMessage(
    @Context() [interaction]: MessageCommandContext,
    @TargetMessage() message: Message,
  ) {
    return interaction.reply({
      content: `> ${message.content || '*No text content*'}`,
      ephemeral: true,
    });
  }

  /* ----------------------------------------------------
   * 7. BUTTON HANDLER
   * ---------------------------------------------------- */
  @Button('BUTTON')
  public async onButtonClick(
    @Context() [interaction]: ButtonContext,
  ) {
    return interaction.reply({ content: '✅ Button clicked!' });
  }

  /* ----------------------------------------------------
   * 8. STRING SELECT MENU
   * ---------------------------------------------------- */
  @StringSelect('SELECT_MENU')
  public async onSelectMenu(
    @Context() [interaction]: StringSelectContext,
    @SelectedStrings() values: string[],
  ) {
    return interaction.reply({
      content: `🎉 You selected: **${values.join(', ')}**`,
      ephemeral: true,
    });
  }

  /* ----------------------------------------------------
   * 9. MODAL SUBMIT HANDLER
   * ---------------------------------------------------- */
  @Modal('pizza')
  public async onModalSubmit(
    @Context() [interaction]: ModalContext,
  ) {
    const pizza = interaction.fields.getTextInputValue('pizza');

    return interaction.reply({
      content: `🍕 Your favorite pizza: **${pizza}**`,
      ephemeral: true,
    });
  }
}






















// import { Injectable, UseInterceptors } from '@nestjs/common';
// import { 
//   Context, TextCommand, Arguments, SlashCommand, Options, 
//   UserCommand, TargetUser, MessageCommand, TargetMessage, 
//   Button, SelectedStrings, StringSelect, Modal 
// } from 'necord';
// import type { 
//   ButtonContext, MessageCommandContext, ModalContext, 
//   SlashCommandContext, StringSelectContext, TextCommandContext, 
//   UserCommandContext 
// } from 'necord';
// import { TextDto } from './users/dto/text.dto';
// import { CatDto } from './cat.dto';
// import { Message, User, EmbedBuilder } from 'discord.js'; // Fixed: EmbedBuilder

// @Injectable()
// export class AppCommands {
//   // **1. Prefix Command** - Responds `!ping` → `pong!`
//   @TextCommand({
//     name: 'ping',
//     description: 'Responds with pong!',
//   })
//   public onPing(
//     @Context() [message]: TextCommandContext,
//     @Arguments() args: string[],
//   ) {
//     return message.reply('pong!');
//   }
  
//   // **2. Slash Command** - `/length <text>` → shows text length
//   @SlashCommand({
//     name: 'length',
//     description: 'Calculate the length of your text',
//   })
//   public async onLength(
//     @Context() [interaction]: SlashCommandContext,
//     @Options() { text }: TextDto,
//   ) {
//     return interaction.reply({
//       content: `The length of your text is: **${text.length}**`,
//       ephemeral: true, // Added: private response
//     });
//   }

//   // **3. Slash Command** - `/ping` → `Pong!`
//   @SlashCommand({
//     name: 'ping',
//     description: 'Responds with pong!',
//   })
//   public async onPing(@Context() [interaction]: SlashCommandContext) {
//     return interaction.reply({ content: 'Pong!' });
//   }

//   // **4. Cat Autocomplete Slash** - `/cat <breed>` → cat info (needs interceptor)
//   @UseInterceptors(CatsAutocompleteInterceptor) // Must be defined separately
//   @SlashCommand({
//     name: 'cat',
//     description: 'Retrieve information about a specific cat breed',
//   })
//   public async onSearch(
//     @Context() [interaction]: SlashCommandContext,
//     @Options() { cat }: CatDto,
//   ) {
//     return interaction.reply({
//       content: `I found information on the breed of **${cat}** cat! 🐱`,
//       ephemeral: true,
//     });
//   }

//   // **5. User Context Menu** - Right-click user → "Get avatar" → shows avatar embed
//   @UserCommand({ name: 'Get avatar' })
//   public async getUserAvatar(
//     @Context() [interaction]: UserCommandContext,
//     @TargetUser() user: User,
//   ) {
//     return interaction.reply({
//       embeds: [
//         new EmbedBuilder() // Fixed: EmbedBuilder instead of MessageEmbed
//           .setTitle(`Avatar of ${user.username}`)
//           .setImage(user.displayAvatarURL({ size: 4096, dynamic: true })),
//       ],
//     });
//   }

//   // **6. Message Context Menu** - Right-click message → "Copy Message" → reposts content
//   @MessageCommand({ name: 'Copy Message' })
//   public async copyMessage(
//     @Context() [interaction]: MessageCommandContext,
//     @TargetMessage() message: Message,
//   ) {
//     return interaction.reply({ 
//       content: `> ${message.content}`, 
//       ephemeral: true 
//     });
//   }

//   // **7. Button Handler** - Clicks button with `customId: 'BUTTON'`
//   @Button('BUTTON')
//   public async onButtonClick(@Context() [interaction]: ButtonContext) {
//     return interaction.reply({ content: '✅ Button clicked!' });
//   }

//   // **8. String Select Menu** - SELECT with `customId: 'SELECT_MENU'`
//   @StringSelect('SELECT_MENU')
//   public async onSelectMenu(
//     @Context() [interaction]: StringSelectContext,
//     @SelectedStrings() values: string[],
//   ) {
//     return interaction.reply({ 
//       content: `🎉 You selected: **${values.join(', ')}**`,
//       ephemeral: true 
//     });
//   }

//   // **9. Modal Handler** - Modal submit with `customId: 'pizza'`
//   @Modal('pizza')
//   public async onModal(@Context() [interaction]: ModalContext) {
//     const pizza = interaction.fields.getTextInputValue('pizza');
//     return interaction.reply({
//       content: `🍕 Your favorite pizza: **${pizza}**`,
//       ephemeral: true,
//     });
//   }
// }
















// import { Injectable, UseInterceptors } from '@nestjs/common';
// import { Context, TextCommand, Arguments, SlashCommand, Options, UserCommand, TargetUser, MessageCommand, TargetMessage, Button, SelectedStrings, StringSelect, Modal } from 'necord';
// import type { ButtonContext, MessageCommandContext, ModalContext, SlashCommandContext, StringSelectContext, TextCommandContext, UserCommandContext } from 'necord';
// import { TextDto } from './users/dto/text.dto';
// import { CatDto } from './cat.dto';
// import { Message, User } from 'discord.js';

// @Injectable()
// export class AppCommands {
//   @TextCommand({
//     name: 'ping',
//     description: 'Responds with pong!',
//   })

//   public onPing(
//     @Context() [message]: TextCommandContext,
//     @Arguments() args: string[],
//   ) {
//     return message.reply('pong!');
//   }
  
//   @SlashCommand({
//       name: 'length',
//       description: 'Calculate the length of your text',
//   })
//   public async onLength(
//       @Context() [interaction]: SlashCommandContext,
//       @Options() { text }: TextDto,
//   ) {
//       return interaction.reply({
//       content: `The length of your text is: ${text.length}`,
//       });
//   }

//   @SlashCommand({
//     name: 'ping',
//     description: 'Responds with pong!',
//   })
//   public async onPing(@Context() [interaction]: SlashCommandContext) {
//     return interaction.reply({ content: 'Pong!' });
//   }

//   @UseInterceptors(CatsAutocompleteInterceptor)
//   @SlashCommand({
//     name: 'cat',
//     description: 'Retrieve information about a specific cat breed',
//   })
//   public async onSearch(
//     @Context() [interaction]: SlashCommandContext,
//     @Options() { cat }: CatDto,
//   ) {
//     return interaction.reply({
//       content: `I found information on the breed of ${cat} cat!`,
//     });
//   }

//   @UserCommand({ name: 'Get avatar' })
//   public async getUserAvatar(
//     @Context() [interaction]: UserCommandContext,
//     @TargetUser() user: User,
//   ) {
//     return interaction.reply({
//       embeds: [
//         new MessageEmbed()
//           .setTitle(`Avatar of ${user.username}`)
//           .setImage(user.displayAvatarURL({ size: 4096, dynamic: true })),
//       ],
//     });
//   }

//   @MessageCommand({ name: 'Copy Message' })
//   public async copyMessage(
//     @Context() [interaction]: MessageCommandContext,
//     @TargetMessage() message: Message,
//   ) {
//     return interaction.reply({ content: message.content });
//   }

//   @Button('BUTTON')
//   public onButtonClick(@Context() [interaction]: ButtonContext) {
//     return interaction.reply({ content: 'Button clicked!' });
//   }

//   @StringSelect('SELECT_MENU')
//   public onSelectMenu(
//     @Context() [interaction]: StringSelectContext,
//     @SelectedStrings() values: string[],
//   ) {
//     return interaction.reply({ content: `You selected: ${values.join(', ')}` });
//   }

//   @Modal('pizza')
//   public onModal(@Context() [interaction]: ModalContext) {
//     return interaction.reply({
//       content: `Your fav pizza : ${interaction.fields.getTextInputValue('pizza')}`
//     });
//   }
    
// }