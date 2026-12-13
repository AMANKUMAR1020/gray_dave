import { Injectable } from '@nestjs/common';
import { AutocompleteInteraction } from 'discord.js';
import { AutocompleteInterceptor } from 'necord';

@Injectable()
export class CatsAutocompleteInterceptor extends AutocompleteInterceptor {
  public async transformOptions(interaction: AutocompleteInteraction) {
    const focused = interaction.options.getFocused(true);
    const choices: string[] = []; // ✅ Fixed: Initialize empty array

    if (focused.name === 'cat') {
      choices.push(...['Siamese', 'Persian', 'Maine Coon']); // ✅ Use push/spread
    }

    // Filter & respond
    const filtered = choices
      .filter((choice) => choice.toLowerCase().startsWith(focused.value.toString().toLowerCase()))
      .slice(0, 25) // Discord limit: max 25 options
      .map((choice) => ({ name: choice, value: choice.toLowerCase() }));

    return interaction.respond(filtered);
  }
}















// import { Injectable } from '@nestjs/common';
// import { AutocompleteInteraction } from 'discord.js';
// import { AutocompleteInterceptor } from 'necord';

// @Injectable()
// export class CatsAutocompleteInterceptor extends AutocompleteInterceptor {
//   public transformOptions(interaction: AutocompleteInteraction) {
//     const focused = interaction.options.getFocused(true);
//     let choices: string[];

//     if (focused.name === 'cat') {
//       choices = ['Siamese', 'Persian', 'Maine Coon'];
//     }

//     return interaction.respond(
//       choices
//         .filter((choice) => choice.startsWith(focused.value.toString()))
//         .map((choice) => ({ name: choice, value: choice })),
//     );
//   }
// }
